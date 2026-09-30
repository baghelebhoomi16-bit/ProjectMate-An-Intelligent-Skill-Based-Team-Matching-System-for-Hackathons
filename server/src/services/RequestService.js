import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '../domain/errors.js';
import { assertTransition } from '../domain/ConnectionRequestState.js';

export class RequestService {
  constructor({ prisma, requestRepository, projectRepository, userRepository }) {
    this.prisma = prisma;
    this.requests = requestRepository;
    this.projects = projectRepository;
    this.users = userRepository;
  }

  async sendRequest({ leaderId, projectId, receiverId, message }) {
    const project = await this.projects.findById(projectId);
    if (!project) throw new NotFoundError('Project not found');
    if (project.leaderId !== leaderId) {
      throw new ForbiddenError('Only the project leader can send connection requests');
    }
    if (project.status !== 'OPEN') {
      throw new ConflictError('Project is not currently recruiting');
    }
    if (project.members.length >= project.maxTeamSize) {
      throw new ConflictError('Team is already full');
    }
    if (project.members.some((m) => m.userId === receiverId)) {
      throw new ConflictError('User is already a member of this project');
    }

    const receiver = await this.users.findById(receiverId);
    if (!receiver) throw new NotFoundError('Candidate not found');
    if (receiver.profile && receiver.profile.openToInvites === false) {
      throw new ConflictError('User is not accepting invites');
    }

    const existing = await this.requests.findByProjectAndReceiver(projectId, receiverId);
    if (existing) {
      if (existing.status === 'PENDING' || existing.status === 'ACCEPTED') {
        throw new ConflictError('An active connection request already exists for this candidate');
      }
      assertTransition(existing.status, 'PENDING');
      // Re-send previously declined/cancelled request
      const updated = await this.requests.updateStatus(existing.id, 'PENDING');
      await this.projects.createEvent(projectId, 'REQUEST_SENT', leaderId, {
        requestId: existing.id,
        receiverId,
      });
      return updated;
    }

    const created = await this.requests.create({
      projectId,
      senderId: leaderId,
      receiverId,
      message,
    });

    await this.projects.createEvent(projectId, 'REQUEST_SENT', leaderId, {
      requestId: created.id,
      receiverId,
    });

    return created;
  }

  async listRequests(userId, { box = 'incoming', status } = {}) {
    return this.requests.findUserRequests(userId, { box, status });
  }

  async accept({ requestId, userId }) {
    return this.prisma.$transaction(async (tx) => {
      const req = await tx.connectionRequest.findUnique({
        where: { id: requestId },
        include: { chatRoom: true },
      });
      if (!req) throw new NotFoundError('Request not found');
      if (req.receiverId !== userId) {
        throw new ForbiddenError('Only the invited candidate can accept the request');
      }
      assertTransition(req.status, 'ACCEPTED');

      const updated = await tx.connectionRequest.update({
        where: { id: requestId },
        data: { status: 'ACCEPTED' },
      });

      let room = req.chatRoom;
      if (!room) {
        room = await tx.chatRoom.create({
          data: { requestId },
        });
      }

      await tx.projectEvent.create({
        data: {
          projectId: req.projectId,
          type: 'REQUEST_ACCEPTED',
          actorId: userId,
          payload: { requestId, roomId: room.id },
        },
      });

      return { request: updated, room };
    });
  }

  async decline({ requestId, userId }) {
    const req = await this.requests.findById(requestId);
    if (!req) throw new NotFoundError('Request not found');
    if (req.receiverId !== userId) {
      throw new ForbiddenError('Only the invited candidate can decline the request');
    }
    assertTransition(req.status, 'DECLINED');

    const updated = await this.requests.updateStatus(requestId, 'DECLINED');
    await this.projects.createEvent(req.projectId, 'REQUEST_DECLINED', userId, {
      requestId,
    });

    return updated;
  }

  async cancel({ requestId, userId }) {
    const req = await this.requests.findById(requestId);
    if (!req) throw new NotFoundError('Request not found');
    if (req.senderId !== userId && req.receiverId !== userId) {
      throw new ForbiddenError('You are not authorized to cancel this request');
    }
    assertTransition(req.status, 'CANCELLED');

    const updated = await this.requests.updateStatus(requestId, 'CANCELLED');

    if (req.chatRoom) {
      await this.prisma.chatRoom.update({
        where: { id: req.chatRoom.id },
        data: { status: 'CLOSED', closedAt: new Date() },
      });
    }

    await this.projects.createEvent(req.projectId, 'REQUEST_CANCELLED', userId, {
      requestId,
    });

    return updated;
  }
}

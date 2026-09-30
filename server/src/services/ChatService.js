import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  ValidationError,
} from '../domain/errors.js';

export class ChatService {
  constructor({ prisma, chatRepository, teamRepository, projectRepository }) {
    this.prisma = prisma;
    this.chats = chatRepository;
    this.teams = teamRepository;
    this.projects = projectRepository;
  }

  async assertParticipant(roomId, userId) {
    const room = await this.chats.findRoomById(roomId);
    if (!room) throw new NotFoundError('Chat room not found');

    const { request } = room;
    if (request.senderId !== userId && request.receiverId !== userId) {
      throw new ForbiddenError('You are not a participant of this chat room');
    }

    return room;
  }

  async listRooms(userId) {
    return this.chats.findRoomsForUser(userId);
  }

  async history(roomId, { before, limit = 50 } = {}) {
    return this.chats.findMessages(roomId, { before, limit });
  }

  async postMessage(roomId, userId, body) {
    await this.assertParticipant(roomId, userId);

    const room = await this.chats.findRoomById(roomId);
    if (room.status !== 'OPEN') {
      throw new ConflictError('Cannot send messages to a closed chat room');
    }

    const trimmed = (body ?? '').trim();
    if (!trimmed || trimmed.length > 2000) {
      throw new ValidationError('Message body must be between 1 and 2000 characters');
    }

    return this.chats.createMessage({
      roomId,
      senderId: userId,
      body: trimmed,
    });
  }

  async setAgreement({ roomId, userId, agreed }) {
    for (let attempt = 0; ; attempt++) {
      try {
        return await this.prisma.$transaction(
          async (tx) => {
            const room = await tx.chatRoom.findUnique({
              where: { id: roomId },
              include: {
                request: {
                  include: {
                    project: { include: { members: true } },
                    receiver: { include: { profile: true } },
                  },
                },
              },
            });

            if (!room) throw new NotFoundError('Room not found');
            const { request } = room;
            const isLeader = request.senderId === userId;
            if (!isLeader && request.receiverId !== userId) {
              throw new ForbiddenError('You are not a participant in this agreement');
            }
            if (room.status !== 'OPEN') {
              throw new ConflictError('Room is closed');
            }

            const updated = await tx.chatRoom.update({
              where: { id: roomId },
              data: isLeader ? { leaderAgreed: agreed } : { candidateAgreed: agreed },
            });

            if (!(updated.leaderAgreed && updated.candidateAgreed)) {
              return { room: updated, finalized: false };
            }

            const { project } = request;
            if (project.members.length >= project.maxTeamSize) {
              throw new ConflictError('Team is already full');
            }

            const member = await tx.teamMember.create({
              data: {
                projectId: project.id,
                userId: request.receiverId,
                role: request.receiver.profile?.preferredRole ?? 'Member',
              },
            });

            await tx.connectionRequest.update({
              where: { id: request.id },
              data: { status: 'FINALIZED' },
            });

            const closed = await tx.chatRoom.update({
              where: { id: roomId },
              data: { status: 'CLOSED', closedAt: new Date() },
            });

            await tx.projectEvent.create({
              data: {
                projectId: project.id,
                type: 'MEMBER_JOINED',
                actorId: request.receiverId,
                payload: { memberId: member.id },
              },
            });

            if (project.members.length + 1 >= project.maxTeamSize) {
              // Team is now complete
              await tx.project.update({
                where: { id: project.id },
                data: { status: 'CLOSED' },
              });

              await tx.projectEvent.create({
                data: {
                  projectId: project.id,
                  type: 'PROJECT_CLOSED',
                  payload: { reason: 'Team reached maximum capacity' },
                },
              });

              // Cancel remaining open invitations
              const stale = await tx.connectionRequest.findMany({
                where: {
                  projectId: project.id,
                  status: { in: ['PENDING', 'ACCEPTED'] },
                  NOT: { id: request.id },
                },
                select: { id: true },
              });

              const ids = stale.map((r) => r.id);
              if (ids.length > 0) {
                await tx.connectionRequest.updateMany({
                  where: { id: { in: ids } },
                  data: { status: 'CANCELLED' },
                });
                await tx.chatRoom.updateMany({
                  where: { requestId: { in: ids } },
                  data: { status: 'CLOSED', closedAt: new Date() },
                });
              }
            }

            return { room: closed, finalized: true, member };
          },
          { isolationLevel: 'Serializable' },
        );
      } catch (e) {
        if (e.code === 'P2034' && attempt < 3) {
          // Serialization failure, retry
          continue;
        }
        throw e;
      }
    }
  }
}

import { BaseRepository } from './BaseRepository.js';

export class RequestRepository extends BaseRepository {
  async findById(id, tx) {
    return this.db(tx).connectionRequest.findUnique({
      where: { id },
      include: {
        project: {
          include: {
            leader: { select: { id: true, name: true } },
            members: true,
          },
        },
        sender: { select: { id: true, name: true } },
        receiver: {
          select: {
            id: true,
            name: true,
            profile: true,
            skills: { include: { skill: true } },
          },
        },
        chatRoom: true,
      },
    });
  }

  async findByProjectAndReceiver(projectId, receiverId, tx) {
    return this.db(tx).connectionRequest.findUnique({
      where: {
        projectId_receiverId: {
          projectId,
          receiverId,
        },
      },
      include: {
        chatRoom: true,
      },
    });
  }

  async findUserRequests(userId, { box = 'incoming', status } = {}, tx) {
    const where = {};
    if (box === 'incoming') {
      where.receiverId = userId;
    } else {
      where.senderId = userId;
    }

    if (status) {
      where.status = status;
    }

    return this.db(tx).connectionRequest.findMany({
      where,
      include: {
        project: {
          select: {
            id: true,
            title: true,
            eventName: true,
            status: true,
          },
        },
        sender: { select: { id: true, name: true } },
        receiver: {
          select: {
            id: true,
            name: true,
            profile: { select: { headline: true, preferredRole: true } },
          },
        },
        chatRoom: { select: { id: true, status: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async create(data, tx) {
    return this.db(tx).connectionRequest.create({
      data,
    });
  }

  async updateStatus(id, status, tx) {
    return this.db(tx).connectionRequest.update({
      where: { id },
      data: { status },
    });
  }
}

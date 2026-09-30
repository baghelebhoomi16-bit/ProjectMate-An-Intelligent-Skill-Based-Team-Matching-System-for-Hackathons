import { BaseRepository } from './BaseRepository.js';

export class ChatRepository extends BaseRepository {
  async findRoomById(id, tx) {
    return this.db(tx).chatRoom.findUnique({
      where: { id },
      include: {
        request: {
          include: {
            project: {
              include: {
                members: true,
                leader: { select: { id: true, name: true } },
              },
            },
            sender: { select: { id: true, name: true } },
            receiver: {
              select: {
                id: true,
                name: true,
                profile: true,
              },
            },
          },
        },
      },
    });
  }

  async findRoomsForUser(userId, tx) {
    return this.db(tx).chatRoom.findMany({
      where: {
        request: {
          OR: [{ senderId: userId }, { receiverId: userId }],
        },
      },
      include: {
        request: {
          include: {
            project: { select: { id: true, title: true } },
            sender: { select: { id: true, name: true } },
            receiver: { select: { id: true, name: true } },
          },
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createMessage(data, tx) {
    return this.db(tx).message.create({
      data,
      include: {
        sender: {
          select: { id: true, name: true },
        },
      },
    });
  }

  async findMessages(roomId, { before, limit = 50 } = {}, tx) {
    const where = { roomId };
    if (before) {
      where.createdAt = { lt: new Date(before) };
    }

    const rows = await this.db(tx).message.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        sender: { select: { id: true, name: true } },
      },
    });

    return rows.reverse();
  }
}

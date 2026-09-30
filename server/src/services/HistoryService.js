export class HistoryService {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async getProjectHistory(userId) {
    return this.prisma.project.findMany({
      where: {
        members: {
          some: { userId },
        },
      },
      include: {
        leader: { select: { id: true, name: true } },
        members: {
          include: {
            user: { select: { id: true, name: true, profile: true } },
          },
        },
        events: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async getArchivedRooms(userId) {
    return this.prisma.chatRoom.findMany({
      where: {
        status: 'CLOSED',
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
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { closedAt: 'desc' },
    });
  }
}

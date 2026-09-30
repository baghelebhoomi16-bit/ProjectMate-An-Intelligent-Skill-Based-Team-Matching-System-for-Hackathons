export class BaseRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  db(tx) {
    return tx ?? this.prisma;
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  upsert(userId: number, storeId: number, score: number) {
    return this.prisma.rating.upsert({
      where: { storeId_userId: { storeId, userId } },
      update: { score },
      create: { score, storeId, userId },
    });
  }

  async ownerDashboard(ownerId: number) {
    const store = await this.prisma.store.findUnique({ where: { ownerId }, include: { ratings: { include: { user: true } } } });
    if (!store) return { store: null, average: 0, raters: [] };
    const average = store.ratings.length ? store.ratings.reduce((a, r) => a + r.score, 0) / store.ratings.length : 0;
    const raters = store.ratings.map(r => ({ userId: r.userId, name: r.user.name, email: r.user.email, score: r.score }));
    return { store: { id: store.id, name: store.name, address: store.address }, average: Number(average.toFixed(2)), raters };
  }
}
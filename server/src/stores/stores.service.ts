import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async listForUser(userId: number, q?: { name?: string; address?: string; sort?: 'name'|'email'|'none'; order?: 'asc'|'desc' }) {
    const stores = await this.prisma.store.findMany({
      where: {
        name: q?.name ? { contains: q.name, mode: 'insensitive' } : undefined,
        address: q?.address ? { contains: q.address, mode: 'insensitive' } : undefined,
      },
      include: { ratings: true, owner: true },
      orderBy: q?.sort && q.sort !== 'none' ? { name: q.sort === 'name' ? q.order || 'asc' : 'asc' } : undefined,
    });

    return stores.map((s) => {
      const overall = s.ratings.length ? s.ratings.reduce((a, r) => a + r.score, 0) / s.ratings.length : 0;
      const my = s.ratings.find((r) => r.userId === userId)?.score ?? null;
      return { id: s.id, name: s.name, address: s.address, ownerEmail: s.owner?.email ?? null, overallRating: Number(overall.toFixed(2)), myRating: my };
    });
  }

  create(name: string, address: string, ownerId?: number) {
    return this.prisma.store.create({ data: { name, address, ownerId } });
  }
}
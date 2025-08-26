import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async dashboard() {
    const [users, stores, ratings] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.store.count(),
      this.prisma.rating.count(),
    ]);
    return { totalUsers: users, totalStores: stores, totalRatings: ratings };
  }

  createUser(data: { name: string; email: string; password: string; role: Role; address?: string }) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({ data: { name: data.name, email: data.email, password: data.password, role: data.role } });
      if (data.role === Role.STORE_OWNER && data.address) {
        await tx.store.create({ data: { name: `${data.name}'s Store`, address: data.address, ownerId: user.id } });
      }
      return user;
    });
  }

  createStore(data: { name: string; address: string; ownerId?: number }) {
    return this.prisma.store.create({ data });
  }

  async listUsers(q: { name?: string; email?: string; address?: string; role?: Role; sort?: 'name'|'email'; order?: 'asc'|'desc' }) {
    const users = await this.prisma.user.findMany({
      where: {
        name: q.name ? { contains: q.name, mode: 'insensitive' } : undefined,
        email: q.email ? { contains: q.email, mode: 'insensitive' } : undefined,
        role: q.role,
      },
      orderBy: q.sort ? { [q.sort]: q.order || 'asc' } : undefined,
      include: { store: { include: { ratings: true } } },
    });
    return users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      address: u.store?.address ?? null,
      rating: u.role === Role.STORE_OWNER && u.store ? (u.store.ratings.length ? Number((u.store.ratings.reduce((a,r)=>a+r.score,0)/u.store.ratings.length).toFixed(2)) : 0) : null,
    }));
  }

  async listStores(q: { name?: string; email?: string; address?: string; sort?: 'name'|'email'; order?: 'asc'|'desc' }) {
    const stores = await this.prisma.store.findMany({
      where: {
        name: q.name ? { contains: q.name, mode: 'insensitive' } : undefined,
        address: q.address ? { contains: q.address, mode: 'insensitive' } : undefined,
        owner: q.email ? { email: { contains: q.email, mode: 'insensitive' } } : undefined,
      },
      orderBy: q.sort === 'name' ? { name: q.order || 'asc' } : undefined,
      include: { owner: true, ratings: true },
    });
    return stores.map(s => ({
      id: s.id,
      name: s.name,
      address: s.address,
      ownerEmail: s.owner?.email ?? null,
      rating: s.ratings.length ? Number((s.ratings.reduce((a,r)=>a+r.score,0)/s.ratings.length).toFixed(2)) : 0,
    }));
  }
}
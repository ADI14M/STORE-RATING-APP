import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { hashPassword } from '../common/utils/password.util';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  me(userId: number) {
    return this.prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, role: true } });
  }

  async updatePassword(userId: number, newPassword: string) {
    return this.prisma.user.update({ where: { id: userId }, data: { password: await hashPassword(newPassword) } });
  }
}
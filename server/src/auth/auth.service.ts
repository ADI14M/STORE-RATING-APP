import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { hashPassword, comparePassword } from '../common/utils/password.util';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async signup(dto: SignupDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new UnauthorizedException('Email already registered');

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: await hashPassword(dto.password),
        role: dto.role ?? Role.USER,
      },
    });

    // If role is STORE_OWNER and address provided, create an empty store now
    if (user.role === Role.STORE_OWNER && dto.address) {
      await this.prisma.store.create({ data: { name: `${user.name}'s Store`, address: dto.address, ownerId: user.id } });
    }

    return this.signToken(user.id, user.email, user.role);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await comparePassword(dto.password, user.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return this.signToken(user.id, user.email, user.role);
  }

  private async signToken(sub: number, email: string, role: Role) {
    const access_token = await this.jwt.signAsync({ sub, email, role });
    return { access_token, role };
  }
}
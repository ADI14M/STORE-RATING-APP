import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Length, Matches } from 'class-validator';

class PasswordDto {
  @Length(8,16)
  @Matches(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/)
  password!: string;
}

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('me')
  me(@Req() req: any) { return this.users.me(req.user.id); }

  @Patch('password')
  updatePassword(@Req() req: any, @Body() dto: PasswordDto) {
    return this.users.updatePassword(req.user.id, dto.password);
  }
}
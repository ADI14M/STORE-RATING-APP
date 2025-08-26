import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { Role } from '../common/enums/role.enum';
import { IsEmail, IsEnum, IsOptional, Length, Matches, MaxLength } from 'class-validator';

class CreateAdminUserDto {
  @Length(20,60) name!: string;
  @IsEmail() email!: string;
  @Length(8,16) @Matches(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/) password!: string;
  @IsEnum(Role) role!: Role;
  @IsOptional() @MaxLength(400) address?: string; // if STORE_OWNER
}

class CreateStoreDto {
  @Length(20,60) name!: string;
  @MaxLength(400) address!: string;
  @IsOptional() ownerId?: number;
}

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get('dashboard') dashboard() { return this.admin.dashboard(); }

  @Post('users')
  async createUser(@Body() dto: CreateAdminUserDto) {
    return this.admin.createUser({ ...dto, password: dto.password });
  }

  @Post('stores')
  createStore(@Body() dto: CreateStoreDto) { return this.admin.createStore(dto); }

  @Get('users')
  listUsers(@Query() q: any) { return this.admin.listUsers(q); }

  @Get('stores')
  listStores(@Query() q: any) { return this.admin.listStores(q); }
}
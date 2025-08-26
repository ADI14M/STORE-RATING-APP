import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { StoresService } from './stores.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Length, MaxLength, IsOptional, IsInt, Min } from 'class-validator';

class CreateStoreDto {
  @Length(20,60) name!: string;
  @MaxLength(400) address!: string;
  @IsOptional() @IsInt() @Min(1) ownerId?: number;
}

@Controller('stores')
@UseGuards(JwtAuthGuard)
export class StoresController {
  constructor(private stores: StoresService) {}

  @Get()
  list(@Req() req: any, @Query('name') name?: string, @Query('address') address?: string) {
    return this.stores.listForUser(req.user.id, { name, address });
  }

  @Post()
  create(@Body() dto: CreateStoreDto) {
    return this.stores.create(dto.name, dto.address, dto.ownerId);
  }
}
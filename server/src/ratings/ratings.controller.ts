import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { IsInt, Max, Min } from 'class-validator';

class RateDto { @IsInt() @Min(1) @Max(5) score!: number; }

@Controller('ratings')
@UseGuards(JwtAuthGuard)
export class RatingsController {
  constructor(private ratings: RatingsService) {}

  @Post(':storeId')
  rate(@Req() req: any, @Param('storeId', ParseIntPipe) storeId: number, @Body() dto: RateDto) {
    return this.ratings.upsert(req.user.id, storeId, dto.score);
  }

  @Patch(':storeId')
  modify(@Req() req: any, @Param('storeId', ParseIntPipe) storeId: number, @Body() dto: RateDto) {
    return this.ratings.upsert(req.user.id, storeId, dto.score);
  }

  @Get('owner/dashboard')
  ownerDashboard(@Req() req: any) { return this.ratings.ownerDashboard(req.user.id); }
}
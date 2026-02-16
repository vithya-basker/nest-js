import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Farmer } from 'src/farmer/farmer.entity';
import { FarmerService } from '../farmer/farmer.service';
import { FarmerController } from './farmer.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Farmer])],
  providers: [FarmerService],
  controllers: [FarmerController],
  exports: [FarmerService],
  
})
export class FarmerModule {}
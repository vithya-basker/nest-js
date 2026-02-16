import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Farmer } from './farmer.entity';
import { CreateFarmerDto } from '../farmer/dto/create-farmer.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class FarmerService {
  constructor(
    @InjectRepository(Farmer)
    private repo: Repository<Farmer>,
  ) {}

  async create(dto: CreateFarmerDto) {

    const existing = await this.repo.findOne({    //users  already irukaingalanu check panrom
      where:[
        {username:dto.username},
        {email:dto.email},
        {mobile:dto.mobile}
      ],
    });

    if (existing) {
      throw new BadRequestException('Username and Email and mobile number already use!');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const farmer = this.repo.create({
      ...dto,
      password: hashed,
    });

    return this.repo.save(farmer);     //db save agum
  }

  async findByUsername(username: string) {
    return this.repo.findOne({ where: { username } });
  }
}
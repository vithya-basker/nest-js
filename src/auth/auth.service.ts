import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { FarmerService } from '../farmer/farmer.service';

@Injectable()
export class AuthService {
  constructor(
    private farmerService: FarmerService,
    private jwtService: JwtService,
  ) {}

  async login(username: string, pass: string) {
    const user = await this.farmerService.findByUsername(username);  //username check pannum
    if (!user) {
      throw new UnauthorizedException('(User not found)');
    }

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('(Wrong password)');
    }

    const payload = { sub: user.id, username: user.username, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),      //token generate
    };
  }
} 
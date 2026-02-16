
import { Body, Controller, Post, Get, UseGuards, Request } from '@nestjs/common';
import { FarmerService } from './farmer.service';
import { CreateFarmerDto } from './dto/create-farmer.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; //  Import  important

@Controller('farmer')
export class FarmerController {
  constructor(private readonly farmerService: FarmerService) {}

  
  // URL: POST http://localhost:3000/farmer            //new farmer create
  @Post()
  create(@Body() dto: CreateFarmerDto) {
    return this.farmerService.create(dto);
  }

  
  // URL: GET http://localhost:3000/farmer/profile ///login seithavarin vivaram
  @UseGuards(JwtAuthGuard) 
  @Get('profile')
  getProfile(@Request() req) {
    // req.user-login seithavarin username and password and role
    return req.user; 
  }
}
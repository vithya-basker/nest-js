
import { Controller, Post, Body,HttpCode,HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
// import { JwtAuthGuard } from './jwt-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

 
  
   @Post('login')
  @HttpCode(HttpStatus.OK)   // ithu than key line
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto.username, dto.password);
  }
}
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignIn, SignUp } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService : AuthService) {}
  
  @Post('SignUp')
  async signup(@Body() dto:SignUp){
     return this.authService.signup(dto)
  }
  
  @Post('SignIn')
  async signin(@Body() dto:SignIn){
     return this.authService.signin(dto)
  }
}

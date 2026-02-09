import { PrismaService } from '@/common/prisma/prisma.service';
import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SignIn, SignUp } from './dto/create-auth.dto';
import { throwError } from 'rxjs';
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
  constructor (
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
   ){}
   
   async signup(dto: SignUp){
       return "ok"
   }

   async signin(dto: SignIn){
    
   }
   
}

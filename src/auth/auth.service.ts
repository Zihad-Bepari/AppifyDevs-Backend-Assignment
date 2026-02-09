import { PrismaService } from '@/common/prisma/prisma.service';
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { SignIn, SignUp } from './dto/create-auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
  constructor (
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
   ){}
   
   async signup(dto: SignUp) {
      const existUser = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });
      if (existUser) throw new BadRequestException('User already exists.');

      if (dto.password !== dto.repet_password) {
        throw new BadRequestException('Passwords do not match.');
      }

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const userData: any = {
        email: dto.email,
        password: hashedPassword,
        userName: dto.userName,
        phone: dto.phone,
      };

      if (dto.role) userData.role = dto.role;

      const user = await this.prisma.user.create({
        data: userData,
      });

       return { message: 'User successfully created' };
}


  async signin(dto: SignIn) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(dto.password, user.password);
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken  =await this.jwt.signAsync(payload);

    return {
      message: 'Login successful',
      accessToken ,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
   
}

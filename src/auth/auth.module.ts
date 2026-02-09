import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from '@/common/prisma/prisma.service';

@Module({
  imports: [
    JwtModule.register({
      secret: 'YOUR_SECRET_KEY', // replace with env var
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}

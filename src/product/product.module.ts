import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { AuthModule } from '@/auth/auth.module';
import { PrismaModule } from '@/common/prisma/prisma.module';

@Module({
  imports: [
  PrismaModule
  ],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}

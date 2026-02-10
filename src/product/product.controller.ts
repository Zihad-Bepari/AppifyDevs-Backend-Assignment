import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, BadRequestException } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from '@/common/guards/roles.guard';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { Role } from 'generated/prisma/enums';
import { Admin } from '@/common/decorators/admin-user.decorator';
import { Roles } from '@/common/decorators/roles';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  
  @Admin()
  @Post()
  @ApiOperation({ summary: 'Create a new product: (Admin)' })
  async createProduct(@Body() dto: CreateProductDto) {
    return this.productService.createProduct(dto);
  }
  
  @Roles(Role.USER,Role.ADMIN)
  @Get()
  @ApiOperation({ summary: 'Get all products: (Admin || user)' })
  async getAllProducts() {
    return this.productService.getAllProducts();
  }
  
  @ApiOperation({ summary: 'Get one profuct: (Admin || user)' })
  @Roles(Role.USER,Role.ADMIN)
  @Get(':id')
  async getProductById(@Param('id') id: string) {
    return this.productService.getProductById(id);
  }
  
  @Admin()
  @Patch(':id')
  @ApiOperation({ summary: 'Update a product (Admin)' })
  async updateProduct(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productService.updateProduct(id, dto);
  }
  
  
  @Admin()
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product (Admin)' })
  async deleteProduct(@Param('id') id: string) {
    return this.productService.deleteProduct(id);
  } 
  
}

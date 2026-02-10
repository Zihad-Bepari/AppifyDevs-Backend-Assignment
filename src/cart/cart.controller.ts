import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { Roles } from '@/common/decorators/roles';
import { Role } from 'generated/prisma/enums';
import { CreateCartDto, RemoveCartItemDto, RemoveentirecartDto } from './dto/create-cart.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}
  
 @Roles(Role.USER)
 @ApiOperation({ summary: 'Add a product to the logged-in user\'s cart' })
 @Post('add')
  addToCart(@Body() dto: CreateCartDto) {
    return this.cartService.addToCart(dto);
  }
  
  
  @Roles(Role.USER)
  @ApiOperation({ summary: 'Get the cart for a specific user by userId' })
  @Get('user/:userId')
  getCartByUser(@Param('userId') userId: string) {
    return this.cartService.getCartByUser(userId);
  }
  
  @Roles(Role.USER)
  @ApiOperation({ summary: 'Remove a specific item from the logged-in user\'s cart' })
  @Delete(':itemId')
  removeItem(@Body() dto: RemoveCartItemDto) {
    return this.cartService.removeItem(dto);
  }
  
  @Roles(Role.USER)
  @ApiOperation({ summary: 'Clear all items from the logged-in user\'s cart' })
  @Delete()
  clearCart(@Body() dto: RemoveentirecartDto) {
    return this.cartService.clearCart(dto);
  }
}

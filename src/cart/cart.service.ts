import { PrismaService } from '@/common/prisma/prisma.service';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCartDto, RemoveCartItemDto, RemoveentirecartDto } from './dto/create-cart.dto';


@Injectable()
export class CartService {
   constructor(private readonly prisma: PrismaService){}

  async addToCart(dto: CreateCartDto) {
    const qty = parseInt(dto.quantity);
    if (isNaN(qty) || qty < 1) {
      throw new BadRequestException('Quantity must be a positive number');
    }

    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.stock < qty) {
      throw new BadRequestException('Not enough stock');
    }

    let cart = await this.prisma.cart.findFirst({
      where: { userId: dto.userId },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId: dto.userId },
      });
    }

    const existingItem = await this.prisma.cartItem.findFirst({
        where: {
            cartId: cart.id,
            productId: dto.productId,
        },
        });

    if (existingItem) {
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + qty },
      });
    }

    return this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: dto.productId,
        quantity: qty,
      },
    });
  }

  async getAllUserCart() {
  const carts = await this.prisma.cart.findMany({
    include: {
      items: {
        include: {
          product: true, 
        },
      },
      user: true, 
    },
  });

  return carts;
}
 async getCartByUser(userId: string) {
  const cart = await this.prisma.cart.findFirst({
    where: { userId },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!cart) {
    return { message: 'Cart is empty', items: [] };
  }

  return cart;
} 
 async removeItem(dto : RemoveCartItemDto) {
    const item = await this.prisma.cartItem.findUnique({
      where: { id: dto.itemId },
      include: { cart: true },
    });

    if (!item) throw new NotFoundException('Cart item not found');

    if (item.cart.userId !== dto.userId) {
      throw new NotFoundException('You do not own this cart item');
    }

    return this.prisma.cartItem.delete({
      where: { id: dto.itemId },
    });
  }

  async clearCart(dto: RemoveentirecartDto) {
    const cart = await this.prisma.cart.findFirst({
      where: { userId: dto.userId },
    });

    if (!cart) {
      return { message: 'Cart is already empty' };
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return { message: 'Cart cleared successfully' };
  }

}

import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateCartDto {
    @ApiProperty({example: "b98f06dd-8816-4ff0-b63a-04fd04cc59da"})
    @IsString()
    @IsNotEmpty()
    userId: string
    
    @ApiProperty({example: "b98f06dd-8816-4ff0-b63a-04fd04cc59da"})
    @IsString()
    @IsNotEmpty()
    productId: string
    
    @ApiProperty({example: "10"})
    @IsString()
    @IsNotEmpty()
    quantity: string
}

export class RemoveCartItemDto {
  @ApiProperty({example: "b98f06dd-8816-4ff0-b63a-04fd04cc59da"})
  @IsString()
  @IsNotEmpty()
  itemId: string;

  @ApiProperty({example: "b98f06dd-8816-4ff0-b63a-04fd04cc59da"})
  @IsString()
  @IsNotEmpty()
  userId: string
}

export class RemoveentirecartDto {
  @ApiProperty({example: "b98f06dd-8816-4ff0-b63a-04fd04cc59da"})
  @IsString()
  @IsNotEmpty()
  userId: string
}
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Validate } from "class-validator";
import { Role } from "generated/prisma/enums";

export class SignUp {
        @ApiProperty({example: "user"})
        @IsString()
        @IsNotEmpty()
        userName: string 
        
        @ApiProperty({example: "user@gmail.com"})
        @IsEmail()
        @IsNotEmpty()
        email: string
        
        @ApiProperty({ example: "12345678" })
        @IsString()
        @IsNotEmpty()
        password: string;

        @ApiProperty({ example: "12345678" })
        @IsString()
        @IsNotEmpty()
        repet_password: string;
        
        @ApiProperty({ example: "01712345678" })
        @IsNotEmpty()
        phone: string

        @IsOptional()
        role?: Role
}

export class SignIn {
        @ApiProperty({example: "user@gmail.com"})
        @IsEmail()
        @IsNotEmpty()
        email: string
        
        @ApiProperty({example: "12345678"})
        @IsString()
        @IsNotEmpty()
        password: string
}
import { PartialType } from '@nestjs/swagger';
import { SignUp } from './create-auth.dto';

export class UpdateAuthDto extends PartialType(SignUp) {}

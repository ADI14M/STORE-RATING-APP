import { IsEmail, IsEnum, IsNotEmpty, IsOptional, Length, Matches, MaxLength } from 'class-validator';
import { Role } from '../../common/enums/role.enum';

export class SignupDto {
  @Length(20, 60)
  name!: string;

  @IsEmail()
  email!: string;

  @Length(8, 16)
  @Matches(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/, { message: 'Password must include at least one uppercase letter and one special character.' })
  password!: string;

  @IsEnum(Role)
  @IsOptional()
  role?: Role; // defaults to USER

  @IsOptional()
  @MaxLength(400)
  address?: string; // only applicable when creating store owner with a store
}
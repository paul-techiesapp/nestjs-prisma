import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateLibrarianDto {
  /** Full name of the librarian */
  @IsString()
  @MaxLength(255)
  name!: string;

  /** Unique email address */
  @IsEmail()
  email!: string;

  /** Unique employee number */
  @IsString()
  @MaxLength(50)
  employeeNumber!: string;
}

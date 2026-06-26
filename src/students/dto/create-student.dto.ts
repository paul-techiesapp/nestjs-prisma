import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateStudentDto {
  /** Full name of the student */
  @IsString()
  @MaxLength(255)
  name!: string;

  /** Unique email address */
  @IsEmail()
  email!: string;

  /** Unique student/matric number */
  @IsString()
  @MaxLength(50)
  studentNumber!: string;
}

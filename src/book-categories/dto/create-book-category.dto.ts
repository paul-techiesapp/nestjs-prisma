import { IsString, MaxLength } from 'class-validator';

export class CreateBookCategoryDto {
  /** Unique category name (e.g. "Fiction") */
  @IsString()
  @MaxLength(255)
  name!: string;
}

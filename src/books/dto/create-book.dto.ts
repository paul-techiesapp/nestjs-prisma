import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateBookDto {
  /** Title of the book */
  @IsString()
  @MaxLength(255)
  title!: string;

  /** Name of the author */
  @IsString()
  @MaxLength(255)
  author!: string;

  /** ISBN — unique if provided */
  @IsOptional()
  @IsString()
  @MaxLength(20)
  isbn?: string;

  /** Total number of copies the library owns */
  @IsOptional()
  @IsInt()
  @Min(0)
  totalCopies?: number;

  /** ID of the category this book belongs to */
  @IsInt()
  categoryId!: number;
}

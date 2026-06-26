import { PartialType } from '@nestjs/swagger';
import { CreateBookDto } from './create-book.dto';

// PartialType makes every field optional and carries the Swagger metadata over.
export class UpdateBookDto extends PartialType(CreateBookDto) {}

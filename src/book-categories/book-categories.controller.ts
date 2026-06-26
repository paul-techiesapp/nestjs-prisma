import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BookCategoriesService } from './book-categories.service';
import { CreateBookCategoryDto } from './dto/create-book-category.dto';
import { UpdateBookCategoryDto } from './dto/update-book-category.dto';

@ApiTags('book-categories')
@Controller('book-categories')
export class BookCategoriesController {
  constructor(private readonly bookCategoriesService: BookCategoriesService) {}

  /** Create a new book category */
  @Post()
  create(@Body() dto: CreateBookCategoryDto) {
    return this.bookCategoriesService.create(dto);
  }

  /** List all book categories */
  @Get()
  findAll() {
    return this.bookCategoriesService.findAll();
  }

  /** Get a single book category by id */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookCategoriesService.findOne(id);
  }

  /** Update a book category */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookCategoryDto,
  ) {
    return this.bookCategoriesService.update(id, dto);
  }

  /** Delete a book category */
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bookCategoriesService.remove(id);
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookCategoryDto } from './dto/create-book-category.dto';
import { UpdateBookCategoryDto } from './dto/update-book-category.dto';

@Injectable()
export class BookCategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateBookCategoryDto) {
    return this.prisma.bookCategory.create({ data: dto });
  }

  findAll() {
    return this.prisma.bookCategory.findMany({ include: { books: true } });
  }

  async findOne(id: number) {
    const category = await this.prisma.bookCategory.findUnique({
      where: { id },
      include: { books: true },
    });
    if (!category) {
      throw new NotFoundException(`Book category ${id} not found`);
    }
    return category;
  }

  async update(id: number, dto: UpdateBookCategoryDto) {
    await this.findOne(id);
    return this.prisma.bookCategory.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.bookCategory.delete({ where: { id } });
  }
}

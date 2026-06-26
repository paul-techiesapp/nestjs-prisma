import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLibrarianDto } from './dto/create-librarian.dto';
import { UpdateLibrarianDto } from './dto/update-librarian.dto';

@Injectable()
export class LibrariansService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateLibrarianDto) {
    return this.prisma.librarian.create({ data: dto });
  }

  findAll() {
    return this.prisma.librarian.findMany();
  }

  async findOne(id: number) {
    const librarian = await this.prisma.librarian.findUnique({ where: { id } });
    if (!librarian) {
      throw new NotFoundException(`Librarian ${id} not found`);
    }
    return librarian;
  }

  async update(id: number, dto: UpdateLibrarianDto) {
    await this.findOne(id);
    return this.prisma.librarian.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.librarian.delete({ where: { id } });
  }
}

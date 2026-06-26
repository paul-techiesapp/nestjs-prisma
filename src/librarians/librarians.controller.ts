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
import { CreateLibrarianDto } from './dto/create-librarian.dto';
import { UpdateLibrarianDto } from './dto/update-librarian.dto';
import { LibrariansService } from './librarians.service';

@ApiTags('librarians')
@Controller('librarians')
export class LibrariansController {
  constructor(private readonly librariansService: LibrariansService) {}

  /** Create a new librarian */
  @Post()
  create(@Body() dto: CreateLibrarianDto) {
    return this.librariansService.create(dto);
  }

  /** List all librarians */
  @Get()
  findAll() {
    return this.librariansService.findAll();
  }

  /** Get a single librarian by id */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.librariansService.findOne(id);
  }

  /** Update a librarian */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLibrarianDto,
  ) {
    return this.librariansService.update(id, dto);
  }

  /** Delete a librarian */
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.librariansService.remove(id);
  }
}

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookCategoriesModule } from './book-categories/book-categories.module';
import { BooksModule } from './books/books.module';
import { LibrariansModule } from './librarians/librarians.module';
import { PrismaModule } from './prisma/prisma.module';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    BooksModule,
    BookCategoriesModule,
    StudentsModule,
    LibrariansModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

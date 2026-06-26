import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaMariaDb(process.env.DATABASE_URL as string);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  // Categories
  const [fiction, science, history] = await Promise.all([
    prisma.bookCategory.upsert({
      where: { name: 'Fiction' },
      update: {},
      create: { name: 'Fiction' },
    }),
    prisma.bookCategory.upsert({
      where: { name: 'Science' },
      update: {},
      create: { name: 'Science' },
    }),
    prisma.bookCategory.upsert({
      where: { name: 'History' },
      update: {},
      create: { name: 'History' },
    }),
  ]);

  // Books
  await Promise.all([
    prisma.book.upsert({
      where: { isbn: '9780451524935' },
      update: {},
      create: {
        title: '1984',
        author: 'George Orwell',
        isbn: '9780451524935',
        totalCopies: 5,
        categoryId: fiction.id,
      },
    }),
    prisma.book.upsert({
      where: { isbn: '9780553380163' },
      update: {},
      create: {
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        isbn: '9780553380163',
        totalCopies: 3,
        categoryId: science.id,
      },
    }),
    prisma.book.upsert({
      where: { isbn: '9780060935467' },
      update: {},
      create: {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '9780060935467',
        totalCopies: 4,
        categoryId: fiction.id,
      },
    }),
    prisma.book.upsert({
      where: { isbn: '9780099590088' },
      update: {},
      create: {
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        isbn: '9780099590088',
        totalCopies: 6,
        categoryId: history.id,
      },
    }),
  ]);

  // Students
  await Promise.all([
    prisma.student.upsert({
      where: { email: 'alice@school.edu' },
      update: {},
      create: {
        name: 'Alice Tan',
        email: 'alice@school.edu',
        studentNumber: 'S0001',
      },
    }),
    prisma.student.upsert({
      where: { email: 'bob@school.edu' },
      update: {},
      create: {
        name: 'Bob Lim',
        email: 'bob@school.edu',
        studentNumber: 'S0002',
      },
    }),
  ]);

  // Librarians
  await prisma.librarian.upsert({
    where: { email: 'mary@library.edu' },
    update: {},
    create: {
      name: 'Mary Wong',
      email: 'mary@library.edu',
      employeeNumber: 'E0001',
    },
  });

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => {
    void prisma.$disconnect();
  });

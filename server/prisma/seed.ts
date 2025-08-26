import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { Role } from '@prisma/client/index';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPass = await hash('Admin@123', 10);
  const ownerPass = await hash('Owner@123', 10);
  const userPass = await hash('User@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { name: 'System Administrator Default', email: 'admin@example.com', password: adminPass, role: Role.ADMIN },
  });

  const owner = await prisma.user.upsert({
    where: { email: 'owner@example.com' },
    update: {},
    create: { name: 'Default Owner', email: 'owner@example.com', password: ownerPass, role: Role.STORE_OWNER },
  });

  const store = await prisma.store.upsert({
    where: { ownerId: owner.id },
    update: {},
    create: { name: "Default Owner's Store", address: '123 Market Street, City', ownerId: owner.id },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: { name: 'Normal User', email: 'user@example.com', password: userPass, role: Role.USER },
  });

  await prisma.rating.create({ data: { userId: user.id, storeId: store.id, score: 4 } });

  console.log({ admin, owner, user, store });
}

main().finally(() => prisma.$disconnect());
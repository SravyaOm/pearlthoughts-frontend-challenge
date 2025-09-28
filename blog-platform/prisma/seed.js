// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create two sample blog posts
  await prisma.post.create({
    data: {
      title: 'First Post: A Journey into Next.js',
      slug: 'first-post-a-journey-into-next-js',
      excerpt: 'This is a short summary of our first exciting post about Next.js.',
      content: '<p>This is the full content of the first post. It can contain <strong>HTML</strong> tags.</p>',
    },
  });

  await prisma.post.create({
    data: {
      title: 'Prisma Makes Databases Easy',
      slug: 'prisma-makes-databases-easy',
      excerpt: 'Learn how Prisma simplifies database interactions in modern web apps.',
      content: '<p>Exploring the features of Prisma and how it helps developers build faster.</p>',
    },
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
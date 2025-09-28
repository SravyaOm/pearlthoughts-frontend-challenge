import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(' Starting script...');

  // Create a new blog post
  const newPost = await prisma.blog.create({
    data: {
      title: 'Hello from Prisma!',
      slug: 'hello-from-prisma',
      content: 'This is my first post created with Prisma Client.',
      excerpt: 'A short summary of the post.',
    },
  });
  console.log(' Created a new blog post:', newPost);

  // Read all blog posts from the database
  const allPosts = await prisma.blog.findMany();
  console.log('All blog posts in the database:');
  console.dir(allPosts, { depth: null });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log(' Script finished and disconnected from database.');
  });
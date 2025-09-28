import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { title, slug, description, content, tags, image } = req.body;

    try {
      const post = await prisma.post.create({
        data: {
          title,
          slug,
          description,
          content,
          tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
          image,
        },
      });
      return res.status(201).json(post);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to create post' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

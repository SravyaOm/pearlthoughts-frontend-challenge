import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const posts = await prisma.post.findMany({
        orderBy: { createdAt: 'desc' },
      });
      return res.status(200).json(posts);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch posts' });
    }
  } 
  
  else if (req.method === 'POST') {
    try {
      const { title, slug, content, excerpt } = req.body;

      if (!title || !slug || !content) {
        return res.status(400).json({ error: 'Title, slug, and content are required.' });
      }

      const newPost = await prisma.post.create({
        data: { title, slug, content, excerpt },
      });
      
      return res.status(201).json(newPost);
    } catch (error) {
       console.log(error);
      if (error.code === 'P2002') {
        return res.status(409).json({ error: 'A post with this slug already exists.' });
      }
      return res.status(500).json({ error: 'Failed to create post' });
    }
  } 
  
  else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
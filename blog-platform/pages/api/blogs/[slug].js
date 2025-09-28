import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  const { slug } = req.query;

  if (req.method === 'GET') {
    try {
      const post = await prisma.post.findUnique({ where: { slug } });
      if (!post) return res.status(404).json({ error: 'Post not found' });
      return res.status(200).json(post);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch post' });
    }
  } 
  
  else if (req.method === 'PUT') {
    try {
      const { title, content, excerpt } = req.body;
      const updatedPost = await prisma.post.update({
        where: { slug },
        data: { title, content, excerpt },
      });
      return res.status(200).json(updatedPost);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update post' });
    }
  } 
  
  else if (req.method === 'DELETE') {
    try {
      await prisma.post.delete({ where: { slug } });
      return res.status(204).end(); // No Content
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete post' });
    }
  } 
  
  else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
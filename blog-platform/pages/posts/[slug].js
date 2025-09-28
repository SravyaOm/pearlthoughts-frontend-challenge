// pages/posts/[slug].js
import prisma from '../../lib/prisma'; // Adjust if your path is different
import Link from 'next/link';

export default function PostPage({ post }) {
  if (!post) {
    return (
      <div style={{ padding: '2rem' }}>
        <h1>Post not found</h1>
        <Link href="/">Back to all posts</Link>
      </div>
    );
  }

  return (
    <article style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      <h1>{post.title}</h1>
      <p style={{ color: '#666' }}>
        Published on: {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <hr />
      {/* This renders the HTML content you saved from the rich text editor */}
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      <hr />
      <Link href="/">← Back to all posts</Link>
    </article>
  );
}

// This function runs on the server for every request to this page
export async function getServerSideProps(context) {
  const { slug } = context.params;

  const post = await prisma.post.findUnique({
    where: { slug },
  });

  return {
    props: {
      // We serialize the post data to ensure date objects are handled correctly
      post: JSON.parse(JSON.stringify(post)),
    },
  };
}
// pages/index.js
import Link from 'next/link';

// 1. UPDATE THE COMPONENT: Use the new 'formattedDate' prop
export default function Home({ posts }) {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>All Posts ({posts.length})</h1>
      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: '2rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
          <h2>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
          {/* Use the pre-formatted date string from the server */}
          <small>Published on: {post.formattedDate}</small>
        </div>
      ))}
    </div>
  );
}


// 2. UPDATE getServerSideProps: Pre-format the date on the server
export async function getServerSideProps() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const serializedPosts = posts.map((post) => {
    // Create a consistent, pre-formatted date string here
    const formattedDate = new Date(post.createdAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }); // Formats to DD/MM/YYYY

    return {
      ...post,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
      formattedDate: formattedDate, // Add the new prop to be used by the component
    };
  });

  return {
    props: {
      posts: serializedPosts,
    },
  };
}
// pages/admin/index.js
import { useState, useEffect } from 'react';

// We use a dynamic import for the Quill editor to prevent server-side rendering issues
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles

const QuillEditor = dynamic(() => import('react-quill'), { ssr: false });

export default function AdminPage() {
  // State for the form
  const [id, setId] = useState(null); // To track if we are editing or creating
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  // State for the list of posts
  const [posts, setPosts] = useState([]);

  // Fetch all posts when the component mounts
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await fetch('/api/blogs');
    const data = await res.json();
    setPosts(data.posts || data); // Adjust based on your API response structure
  };

  // Function to clear the form fields
  const clearForm = () => {
    setId(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
  };

  // Handler for form submission (Create or Update)
  const handleSubmit = async (e) => {
    // FIX: This line is essential. It stops the browser's default behavior
    // and allows our custom fetch request to run instead.
    e.preventDefault();
    
    const postData = { title, slug, excerpt, content };

    let response;
    // If 'id' is present, we are updating (PUT), otherwise creating (POST)
    if (id) {
      response = await fetch(`/api/blogs/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      });
    } else {
      response = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      });
    }

    if (response.ok) {
      clearForm();
      fetchPosts(); // Refresh the list of posts
    } else {
      console.error('Failed to submit post');
    }
  };

  // Handler for setting the form up for editing
  const handleEdit = (post) => {
    setId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setContent(post.content);
  };

  // Handler for deleting a post
  const handleDelete = async (slug) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const response = await fetch(`/api/blogs/${slug}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchPosts(); // Refresh the list
      } else {
        console.error('Failed to delete post');
      }
    }
  };

  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '2rem' }}>
      <div style={{ flex: 1 }}>
        <h2>{id ? 'Edit Post' : 'Create New Post'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Slug (e.g., my-first-post)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            disabled={!!id} // Disable slug editing to avoid issues
          />
          <textarea
            placeholder="Excerpt / Short Description"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows="3"
          />
          <QuillEditor
            theme="snow"
            value={content}
            onChange={setContent}
            style={{ height: '250px', marginBottom: '4rem' }}
          />
          <button type="submit">{id ? 'Update Post' : 'Create Post'}</button>
          {id && <button type="button" onClick={clearForm}>Cancel Edit</button>}
        </form>
      </div>

      <div style={{ flex: 1 }}>
        <h2>Manage Posts</h2>
        {posts.map((post) => (
          <div key={post.id} style={{ borderBottom: '1px solid #eee', padding: '0.5rem 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>{post.title}</span>
            <div>
              <button onClick={() => handleEdit(post)} style={{ marginRight: '0.5rem' }}>Edit</button>
              <button onClick={() => handleDelete(post.slug)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
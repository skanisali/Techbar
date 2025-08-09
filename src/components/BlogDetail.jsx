import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const images = import.meta.glob('../assets/*', { eager: true, as: 'url' });

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/blogs/${id}`)
      .then(res => {
        setBlog(res.data);
        setError('');
      })
      .catch(err => {
        console.error('Error fetching blog:', err);
        setError('Blog not found or server error.');
      });
  }, [id]);

  const getImageUrl = (filename) => {
    const match = Object.entries(images).find(([path]) => path.includes(filename));
    return match ? match[1] : null;
  };

  if (error) {
    return (
      <div className="container mt-5">
        <h2>{error}</h2>
        <button onClick={() => navigate('/')}>Go Back Home</button>
      </div>
    );
  }

  if (!blog) {
    return <div className="container mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h1>{blog.title}</h1>
      <p><em>Category: {blog.category}</em></p>
      {blog.image && (
        <img
          src={getImageUrl(blog.image)}
          alt={blog.title}
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      )}
      <div className="mt-3">
        {Array.isArray(blog.content)
          ? blog.content.map((section, index) => (
              <div key={index} className="mb-3">
                <h4>{section.heading}</h4>
                <p>{section.text}</p>
              </div>
            ))
          : <p>{blog.content}</p>
        }
      </div>
      <p><strong>Author:</strong> {blog.author}</p>
    </div>
  );
}

export default BlogDetails;

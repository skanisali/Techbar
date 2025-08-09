import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Container, Row, Col, Spinner } from 'react-bootstrap';

const images = import.meta.glob('../assets/*', { eager: true, as: 'url' });

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:3000/blogs');
      setBlogs(res.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this blog?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/blogs/${id}`);
      setBlogs(prevBlogs => prevBlogs.filter(blog => blog.id !== id));
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  const getImageUrl = (filename) => {
    const match = Object.entries(images).find(([path]) => path.includes(filename));
    return match ? match[1] : null;
  };

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Latest Blogs</h1>

      <div className="d-flex justify-content-end mb-3">
        <Button variant="success" onClick={() => navigate('/create')}>
          + Create Blog
        </Button>
      </div>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Row>
          {blogs.length > 0 ? (
            blogs.map(blog => (
              <Col key={blog.id} md={6} lg={4} className="mb-4">
                <Card className="h-100 shadow">
                  {blog.image && (
                    <Card.Img
                      variant="top"
                      src={getImageUrl(blog.image)}
                      alt={blog.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  )}
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{blog.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{blog.category}</Card.Subtitle>
                    <Card.Text className="flex-grow-1">
                      {Array.isArray(blog.content)
                        ? blog.content[0]?.text?.slice(0, 100) + '...'
                        : blog.content?.slice(0, 100) + '...'}
                    </Card.Text>
                    <p className="text-muted"><strong>Author:</strong> {blog.author}</p>
                    <div className="d-flex justify-content-between mt-auto">
                      <Button variant="primary" onClick={() => navigate(`/blog/${blog.id}`)}>Read More</Button>
                      <Button variant="warning" onClick={() => navigate(`/edit/${blog.id}`)}>Edit</Button>
                      <Button variant="danger" onClick={() => deleteBlog(blog.id)}>Delete</Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <p>No blogs available.</p>
          )}
        </Row>
      )}
    </Container>
  );
}

export default Home;

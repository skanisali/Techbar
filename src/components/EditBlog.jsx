import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button } from 'react-bootstrap';
import axios from 'axios';

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    email: '',
    image: '',
  });

  const [contentText, setContentText] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3000/blogs/${id}`)
      .then((res) => {
        const blog = res.data;

        setFormData({
          title: blog.title,
          author: blog.author,
          email: blog.email,
          image: blog.image,
        });

        const content = Array.isArray(blog.content)
          ? blog.content.map(item => item.text).join('\n\n')
          : blog.content;

        setContentText(content);
      })
      .catch((err) => {
        console.error('Error loading blog:', err);
        alert('Failed to load blog');
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0]?.name || '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const contentArray = contentText
      .split('\n\n')
      .map(paragraph => ({
        heading: '',  // empty heading
        text: paragraph.trim()
      }))
      .filter(item => item.text); // ignore empty lines

    const updatedBlog = {
      ...formData,
      content: contentArray,
    };

    try {
      await axios.put(`http://localhost:3000/blogs/${id}`, updatedBlog);
      alert('Blog updated successfully!');
      navigate('/');
    } catch (err) {
      console.error('Update error:', err);
      alert('Failed to update blog');
    }
  };

  return (
    <Container className="mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4 fw-bold fs-3">Edit Blog</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Content</Form.Label>
          <Form.Control
            as="textarea"
            rows={10}
            value={contentText}
            onChange={(e) => setContentText(e.target.value)}
            placeholder="Enter paragraphs separated by double newlines"
            required
          />
          <Form.Text className="text-muted">
            Each paragraph will be saved as a separate section. Leave a blank line between them.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Author</Form.Label>
          <Form.Control
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image</Form.Label>
          <Form.Control
            type="file"
            name="image"
            onChange={handleChange}
          />
          <Form.Text className="text-muted">Current image: {formData.image}</Form.Text>
        </Form.Group>

        <Button type="submit" variant="success" className="w-100">
          Update Blog
        </Button>
      </Form>
    </Container>
  );
}

export default EditBlog;

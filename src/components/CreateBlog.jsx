import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateBlog() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    email: '',
    image: '',  
  });

  const navigate = useNavigate();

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

   
    const newBlog = {
      title: formData.title,
      category: "Custom", 
      content: formData.content,
      author: formData.author,
      email: formData.email,
      image: formData.image, 
    };

    try {
      await axios.post('http://localhost:3000/blogs', newBlog);
      alert('Blog created successfully!');
      navigate('/');               
    } catch (error) {
      console.error('Error adding blog:', error);
      alert('Failed to create blog.');
    }
  };

  return (
    <Container className="mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4 fw-bold fs-3">Create a Unique and Beautiful Blog Easily</h2>
      <Form onSubmit={handleSubmit}>
       
        <Form.Group className="mb-3" controlId="formTitle">
          <Form.Label className="fw-bold fs-5">Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter blog title"
            required
          />
        </Form.Group>

        {/* Content */}
        <Form.Group className="mb-3" controlId="formContent">
          <Form.Label className="fw-bold fs-5">Content</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your blog content here..."
            required
          />
        </Form.Group>

        {/* Author */}
        <Form.Group className="mb-3" controlId="formAuthor">
          <Form.Label className="fw-bold fs-5">Author</Form.Label>
          <Form.Control
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Author name"
            required
          />
        </Form.Group>

        {/* Email */}
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label className="fw-bold fs-5">Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </Form.Group>

        {/* Image */}
        <Form.Group className="mb-4" controlId="formImage">
          <Form.Label className="fw-bold fs-5">Upload Image</Form.Label>
          <Form.Control
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*"
          />
          <Form.Text className="text-muted">
          </Form.Text>
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          Submit
        </Button>
      </Form>
    </Container>
  );
}

export default CreateBlog;

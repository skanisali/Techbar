import React from 'react';
import { Navbar, Nav, Container, Form, FormControl, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

function NavigationBar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container fluid>
        <Navbar.Brand as={NavLink} to="/">
          <img
            src={logo}
            alt="TechBar Logo"
            style={{ height: '70px', width: 'auto' }}
            className="d-inline-block align-top"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            {['latest', 'tech', 'reviews', 'ai', 'apple', 'windows'].map((route) => (
              <Nav.Link
                key={route}
                as={NavLink}
                to={`/${route}`}
                className="me-4 fw-bold text-white"
                style={{ letterSpacing: '0.1em', fontSize: '1.4rem' }}
              >
                {route.charAt(0).toUpperCase() + route.slice(1)}
              </Nav.Link>
            ))}
          </Nav>

          <Form className="d-flex">
            <FormControl
              type="search"
              placeholder="Search blogs..."
              className="me-2 bg-white text-dark border-secondary"
              aria-label="Search"
              style={{ width: '300px', height: '40px', fontSize: '1.3rem' }}
            />
            <Button
              style={{
                backgroundColor: '#049cdd',
                borderColor: '#049cdd',
                fontWeight: 'bold',
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Search
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;

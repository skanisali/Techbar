import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-4">
      <Container className="text-center">
        <div className="mb-2">
          <a href="https://www.facebook.com" className="text-white me-3" target="_blank" rel="noreferrer">
            <i className="bi bi-facebook fs-4"></i>
          </a>
          <a href="https://www.instagram.com" className="text-white me-3" target="_blank" rel="noreferrer">
            <i className="bi bi-instagram fs-4"></i>
          </a>
          <a href="https://www.twitter.com" className="text-white me-3" target="_blank" rel="noreferrer">
            <i className="bi bi-twitter-x fs-4"></i> {/* "twitter-x" for new Twitter logo */}
          </a>
          <a href="https://www.linkedin.com" className="text-white me-3" target="_blank" rel="noreferrer">
            <i className="bi bi-linkedin fs-4"></i>
          </a>
          <a href="https://www.youtube.com" className="text-white me-3" target="_blank" rel="noreferrer">
            <i className="bi bi-youtube fs-4"></i>
          </a>
          <a href="https://www.threads.net" className="text-white" target="_blank" rel="noreferrer">
            <i className="bi bi-threads fs-4"></i>
          </a>
        </div>
        <small>
          &copy; {new Date().getFullYear()} TechBar. All rights reserved.
        </small>
      </Container>
    </footer>
  );
}

export default Footer;

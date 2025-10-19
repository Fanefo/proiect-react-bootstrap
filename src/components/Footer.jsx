import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto py-3">
      <Container className="text-center">
        <p>&copy; {new Date().getFullYear()} E-commerce Template. All Rights Reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;

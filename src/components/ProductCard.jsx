import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={product.imageUrl} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="text-muted">${product.price.toFixed(2)}</Card.Text>
        <Button as={Link} to={`/product/${product.id}`} variant="primary" className="mt-auto">
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;

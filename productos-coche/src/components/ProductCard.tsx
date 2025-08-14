import React from 'react';
import { Card, Button } from 'react-bootstrap';

// Después
import type { Product } from '../data';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <Card className="m-3" style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Button variant="primary" href={product.link} target="_blank">
          Ver en Amazon
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;

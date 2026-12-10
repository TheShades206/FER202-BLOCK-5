import React from 'react';
import { products } from '../data/products (2)';
import { Link, useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div>
        <h2>Khong tim thay san pham</h2>
        <Link to="/products">Quay lai danh sach</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Product detail</h1>
      <h2>ID: {id}</h2>
      <h2>Name: {product.name}</h2>
      <h2>Price: {product.price}</h2>
      <Link to="/products">Quay lai</Link>
    </div>
  );
}

export default ProductDetail;
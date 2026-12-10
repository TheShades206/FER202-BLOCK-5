import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h1>404 - Khong tim thay trang</h1>
      <Link to="/">Tro ve trang chu</Link>
    </div>
  );
}

export default NotFound;

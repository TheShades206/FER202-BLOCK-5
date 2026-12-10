import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Trang chu</h1>
      <p>Chao mung ban den voi demo React Router.</p>
      <Link to="/products">Xem danh sach san pham</Link>
    </div>
  );
}

export default Home;

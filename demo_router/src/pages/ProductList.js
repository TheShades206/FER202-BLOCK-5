import React from 'react';
import { products } from '../data/products (2)';
import { Link, useSearchParams } from 'react-router-dom';

const ITEMS_PER_PAGE = 3;

function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));
  const rawPage = Number(searchParams.get('page')) || 1;
  const currentPage = Math.min(Math.max(rawPage, 1), totalPages);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    setSearchParams({ page: String(page) });
  };

  return (
    <div>
      <h2>Danh sach cac san pham</h2>
      <ul>
        {currentProducts.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - <strong>{product.price}</strong>{' '}
            <Link to={`/products/${product.id}`}>Xem chi tiet</Link>
          </li>
        ))}
      </ul>

      <div>
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          Trang truoc
        </button>{' '}
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          return (
            <React.Fragment key={page}>
              <button
                type="button"
                disabled={page === currentPage}
                onClick={() => goToPage(page)}
              >
                {page}
              </button>{' '}
            </React.Fragment>
          );
        })}
        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          Trang sau
        </button>
      </div>
      <p>
        Trang {currentPage} / {totalPages}
      </p>
    </div>
  );
}

export default ProductList;
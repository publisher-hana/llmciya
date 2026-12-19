import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import SubBanner from '../common/SubBanner';
import product1 from '../assets/images/product/01.jpg';
import product2 from '../assets/images/product/02.jpg';
import product3 from '../assets/images/product/03.jpg';
import product4 from '../assets/images/product/04.jpg';
import './Shop.css';

const PRODUCTS = [
  { id: 1, img: product1, name: 'Travel Lunch Bag', price: '$39.00' },
  {
    id: 2,
    img: product2,
    name: 'Sun Bucket Hat',
    price: '$25.00',
    originalPrice: '$32.00',
  },
  { id: 3, img: product3, name: 'Hard Shell Suitcase', price: '$149.00' },
  { id: 4, img: product4, name: 'Instant Camera', price: '$89.00' },
];

function Shop() {
   const handleSearch = (e) => {
    e.preventDefault();
  };

  const [minPrice, setMinPrice] = useState(100);
  const [maxPrice, setMaxPrice] = useState(900);
  const priceMin = 0;
  const priceMax = 1000;
  const handleMinChange = (e) => {
  const value = Math.min(Number(e.target.value), maxPrice - 10);
  setMinPrice(value);
  };
  const handleMaxChange = (e) => {
  const value = Math.max(Number(e.target.value), minPrice + 10);
  setMaxPrice(value);
  };

  return (
    <>
      <SubBanner pageTitle="Shop" />
      <section className="container" style={{ margin: '5rem auto' }}>
        <div className="shop__layout">
          {/* 좌측 상품 목록 */}
          <div className="shop__main">
            <ul className="shop__grid">
              {PRODUCTS.map(({ id, img, name, price, originalPrice }) => (
                <li key={id} className="shop__card box-shadow">
                  <div className="shop__thumb">
                    <img src={img} alt={name} />
                  </div>
                  <div className="shop__info">
                    <h3>{name}</h3>
                    <div className="shop__price">
                      {originalPrice && (
                        <span className="original-price">{originalPrice}</span>
                      )}
                      <span className="current-price">{price}</span>
                    </div>
                    <button
                      type="button"
                      aria-label={`${name} 장바구니에 담기`}
                      className="add-to-cart"
                    >
                      Add to Cart
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 우측 사이드바 */}
          <aside className="shop__sidebar" aria-label="쇼핑 사이드바">
              {/* Search widget */}
            <section className="blog__widget box-shadow" aria-labelledby="blog-search-title">
              <h3 id="blog-search-title">Search</h3>
              <form role="search" onSubmit={handleSearch} className="shop__search-form">
                <label htmlFor="blog-search" className="sr-only">
                  블로그 검색
                </label>
                <input id="blog-search" type="search" placeholder="Search" />
                <button type="submit" aria-label="검색">
                  <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24">
                    <path
                      d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"
                      stroke="#fff"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </button>
              </form>
            </section>
             {/* Search Box (이미 존재한다고 가정) */}
            <section className="shop__widget box-shadow" aria-labelledby="shop-price-title">
              <h2 id="shop-price-title" className="widget-title">Filter by price</h2>
              <div className="slider-wrapper">
                <div className="slider-track" />
                <div
                  className="slider-range"
                  style={{
                    left: `${((minPrice - priceMin) / (priceMax - priceMin)) * 100}%`,
                    width: `${((maxPrice - minPrice) / (priceMax - priceMin)) * 100}%`,
                  }}
                />
                <input
                  type="range"
                  min={priceMin}
                  max={priceMax}
                  value={minPrice}
                  onChange={handleMinChange}
                  className="range-input min-slider"
                  aria-label="최소 가격"
                />
                <input
                  type="range"
                  min={priceMin}
                  max={priceMax}
                  value={maxPrice}
                  onChange={handleMaxChange}
                  className="range-input max-slider"
                  aria-label="최대 가격"
                />
              </div>
              <div className="price-control">
                <p aria-live="polite" className="price-label">
                  Price: {minPrice} — {maxPrice}
                </p>
                <button type="button" className="shop__filter-btn">
                  Filter
                </button>
              </div>
            </section>
            {/* Categories widget */}
            <nav className="blog__widget box-shadow" aria-labelledby="blog-cat-title">
              <h3 id="blog-cat-title">Categories</h3>
              <ul className="category-list">
                {[
                  'Adventure',
                  'Business Travel',
                  'Cruises',
                  'Exotic Vacations',
                  'Golf & Spa',
                  'Holidays',
                  'Honeymoon',
                ].map((cat, idx) => (
                  <li key={idx}>
                    <a href="#">
                      <span>{cat}</span>
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1rem" width="1rem" xmlns="http://www.w3.org/2000/svg"><path d="M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z"></path></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <section className="blog__widget follow box-shadow" aria-labelledby="blog-follow-title">
              <h3 id="blog-follow-title">Subscribe &amp; Follow</h3>
              <ul>
                <li style={{ marginBottom: '6px' }}>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="FaceBook (새 창)"
                  >
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#3b5998"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.89h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z"/>
                    </svg>
                    FaceBook
                  </a>
                </li>
                <li style={{ marginBottom: '6px' }}>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter (새 창)"
                  >
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#1da1f2"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.73 1.04 4.28 4.28 0 00-7.3 3.9A12.14 12.14 0 013 4.79a4.28 4.28 0 001.33 5.71 4.24 4.24 0 01-1.94-.54v.05c0 2.07 1.47 3.8 3.42 4.19-.36.1-.74.15-1.13.15-.28 0-.55-.03-.81-.08.55 1.71 2.15 2.95 4.05 2.99a8.6 8.6 0 01-5.33 1.84c-.35 0-.69-.02-1.03-.06a12.15 12.15 0 006.58 1.93c7.9 0 12.22-6.55 12.22-12.23 0-.19-.01-.37-.02-.56A8.73 8.73 0 0024 4.56a8.5 8.5 0 01-2.54.7z"/>
                    </svg>
                    Twitter
                  </a>
                </li>
                <li style={{ marginBottom: '6px' }}>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Youtube (새 창)"
                  >
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#e62117"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M23.498 6.186a2.99 2.99 0 00-2.106-2.115C19.71 3.5 12 3.5 12 3.5s-7.71 0-9.392.571a2.99 2.99 0 00-2.106 2.115C0 7.894 0 12 0 12s0 4.106.502 5.814a2.99 2.99 0 002.106 2.115C4.29 20.5 12 20.5 12 20.5s7.71 0 9.392-.571a2.99 2.99 0 002.106-2.115C24 16.106 24 12 24 12s0-4.106-.502-5.814zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
                    </svg>
                    Youtube
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram (새 창)"
                  >
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#111111"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.9.26 2.4.44a4.9 4.9 0 011.8 1.08 4.9 4.9 0 011.08 1.8c.18.5.38 1.2.44 2.4.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.26 1.9-.44 2.4a4.9 4.9 0 01-1.08 1.8 4.9 4.9 0 01-1.8 1.08c-.5.18-1.2.38-2.4.44-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.9-.26-2.4-.44a4.9 4.9 0 01-1.8-1.08 4.9 4.9 0 01-1.08-1.8c-.18-.5-.38-1.2-.44-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.26-1.9.44-2.4a4.9 4.9 0 011.08-1.8 4.9 4.9 0 011.8-1.08c.5-.18 1.2-.38 2.4-.44C8.4 2.2 8.8 2.2 12 2.2zm0-2.2C8.7 0 8.3 0 7 .07 5.7.13 4.8.33 4 .6a7.1 7.1 0 00-2.6 1.7A7.1 7.1 0 00.6 4c-.27.8-.47 1.7-.53 3C0 8.3 0 8.7 0 12c0 3.3 0 3.7.07 5 .06 1.3.26 2.2.53 3a7.1 7.1 0 001.7 2.6 7.1 7.1 0 002.6 1.7c.8.27 1.7.47 3 .53C8.3 24 8.7 24 12 24s3.7 0 5-.07c1.3-.06 2.2-.26 3-.53a7.1 7.1 0 002.6-1.7 7.1 7.1 0 001.7-2.6c.27-.8.47-1.7.53-3 .07-1.3.07-1.7.07-5s0-3.7-.07-5c-.06-1.3-.26-2.2-.53-3a7.1 7.1 0 00-1.7-2.6 7.1 7.1 0 00-2.6-1.7c-.8-.27-1.7-.47-3-.53C15.7 0 15.3 0 12 0z"/>
                      <path d="M12 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zm0 10.2a4 4 0 110-8 4 4 0 010 8zM18.4 4.6a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
                    </svg>
                    Instagram
                  </a>
                </li>
              </ul>
            </section>

            <section className="blog__widget box-shadow" aria-labelledby="blog-tags-title">
              <h3 id="blog-tags-title">Tags</h3>
              <ul className="blog__tags">
                {['Blog', 'Adventure', 'WordPress', 'Blogger', 'Food', 'Tourism', 'Travel', 'Magazine'].map(tag => (
                  <li key={tag}>
                    <a href="#" className="blog__tag">{tag}</a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Categories, Subscribe & Follow, Tags sections would follow here */}
          </aside>
        </div>
      </section>
    </>
  );
}

export default Shop;



import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';
import logo from '../assets/images/common/logo.png';

const Header = () => {
  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'Tour', to: '/tour' },
    { name: 'Destination', to: '/destination' },
    { name: 'Blog', to: '/blog' },
    { name: 'Shop', to: '/shop' },
  ];

  return (
    <header className="header">
      <div className="header__container">
        {/* 로고 */}
        <Link to="/" className="header__logo" aria-label="CiyaTrip 홈으로 이동">
          <img src={logo} alt="CiyaTrip 로고" />
        </Link>

        {/* GNB */}
        <nav className="header__nav" aria-label="주요 메뉴">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* 유틸리티 */}
        <div className="header__utility">
          <button
            type="button"
            className="header__cart"
            aria-label="장바구니 (0개 상품)"
          >
            {/* 장바구니 아이콘 */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M7 4V6H5C4.44772 6 4 6.44772 4 7V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V7C20 6.44772 19.5523 6 19 6H17V4C17 2.89543 16.1046 2 15 2H9C7.89543 2 7 2.89543 7 4ZM9 4H15V6H9V4ZM6 8H18V19H6V8Z"
                fill="currentColor"
              />
            </svg>
            <span className="badge">0</span>
          </button>

          <button
            type="button"
            className="header__search"
            aria-label="검색 열기"
          >
            {/* 검색 아이콘 */}
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="25" width="25" xmlns="http://www.w3.org/2000/svg"><path d="M443.5 420.2L336.7 312.4c20.9-26.2 33.5-59.4 33.5-95.5 0-84.5-68.5-153-153.1-153S64 132.5 64 217s68.5 153 153.1 153c36.6 0 70.1-12.8 96.5-34.2l106.1 107.1c3.2 3.4 7.6 5.1 11.9 5.1 4.1 0 8.2-1.5 11.3-4.5 6.6-6.3 6.8-16.7.6-23.3zm-226.4-83.1c-32.1 0-62.3-12.5-85-35.2-22.7-22.7-35.2-52.9-35.2-84.9 0-32.1 12.5-62.3 35.2-84.9 22.7-22.7 52.9-35.2 85-35.2s62.3 12.5 85 35.2c22.7 22.7 35.2 52.9 35.2 84.9 0 32.1-12.5 62.3-35.2 84.9-22.7 22.7-52.9 35.2-85 35.2z"></path></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

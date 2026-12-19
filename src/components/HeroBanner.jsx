import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './HeroBanner.css';
import bannerImg from '../assets/images/banner1.jpg';

const HeroBanner = () => {
  return (
    <section className="hero-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="hero-container">
        <h1 className="hero-title">
          <span className="title-line">LET'S</span>
          <span className="title-line">TRAVEL</span>
        </h1>

        <form
          className="search-form"
          role="search"
          aria-label="여행 상품 검색"
          method="GET"
        >
          {/* Destination */}
          <label className="sr-only" htmlFor="destination-select">
            Destination
          </label>
          <div className="search-item">
            <select
              id="destination-select"
              name="destination"
              aria-label="Destination"
              defaultValue=""
            >
              <option value="" disabled hidden>
                Destination
              </option>
              <option value="us">United States</option>
              <option value="ca">Canada</option>
              <option value="uk">United Kingdom</option>
              <option value="au">Australia</option>
              <option value="de">Germany</option>
              <option value="fr">France</option>
              <option value="jp">Japan</option>
            </select>
            <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="icon icon-arrow-down"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"></path></svg>
          </div>

          {/* Date */}
          <label className="sr-only" htmlFor="date-input">
            여행 날짜
          </label>
          <div className="search-item date-item">
            <input
              type="date"
              id="date-input"
              name="date"
              aria-label="여행 날짜"
              defaultValue="2026-12-14"
            />
              <svg
              className="icon-calendar"
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="16"
              height="16"
            > 
            </svg>
          </div>

          {/* Travel Types */}
          <label className="sr-only" htmlFor="travel-type-select">
            Travel types
          </label>
          <div className="search-item">
            <select
              id="travel-type-select"
              name="travelType"
              aria-label="Travel types"
              defaultValue=""
            >
              <option value="" disabled hidden>
                Travel types
              </option>
              <option value="adventure">Adventure</option>
              <option value="city">City Tour</option>
              <option value="cultural">Cultural</option>
              <option value="relax">Relax &amp; Spa</option>
              <option value="nature">Nature</option>
            </select>
            <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="icon icon-arrow-down"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"></path></svg>
          </div>

          {/* Search Button */}
          <button type="submit" className="search-button" aria-label="검색">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M443.5 420.2L336.7 312.4c20.9-26.2 33.5-59.4 33.5-95.5 0-84.5-68.5-153-153.1-153S64 132.5 64 217s68.5 153 153.1 153c36.6 0 70.1-12.8 96.5-34.2l106.1 107.1c3.2 3.4 7.6 5.1 11.9 5.1 4.1 0 8.2-1.5 11.3-4.5 6.6-6.3 6.8-16.7.6-23.3zm-226.4-83.1c-32.1 0-62.3-12.5-85-35.2-22.7-22.7-35.2-52.9-35.2-84.9 0-32.1 12.5-62.3 35.2-84.9 22.7-22.7 52.9-35.2 85-35.2s62.3 12.5 85 35.2c22.7 22.7 35.2 52.9 35.2 84.9 0 32.1-12.5 62.3-35.2 84.9-22.7 22.7-52.9 35.2-85 35.2z"></path></svg>
            <span className="button-text">Search</span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default HeroBanner;

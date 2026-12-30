import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { TRIP_LIST } from "../data/tripData";
import SubBanner from "../common/SubBanner";
import "./DataList.css";


/* ---- 이미지 import ---- */
import day1Img from "../assets/images/trip/details/14.jpg";
import day2Img from "../assets/images/trip/details/15.jpg";
import day3Img from "../assets/images/trip/details/16.jpg";
import day4Img from "../assets/images/trip/details/17.jpg";
import day5Img from "../assets/images/trip/details/18.jpg";
import gallery1 from '../assets/images/gallary/09.jpg';
import gallery2 from '../assets/images/gallary/10.jpg';
import gallery3 from '../assets/images/gallary/11.jpg';
import gallery4 from '../assets/images/gallary/12.jpg';
import gallery5 from '../assets/images/gallary/13.jpg';

/* ---- Rating items ---- */
const RATING_ITEMS = [
  { label: "Quality", value: 50 },
  { label: "Space", value: 30 },
  { label: "Price", value: 20 },
  { label: "Location", value: 80 },
  { label: "Service", value: 65 },
  { label: "Cleanliness", value: 65 },
];

/* ---- Day accordion data ---- */
const DAY_ITEMS = [
  {
    id: 1,
    title: "Day1 : male - South Males Atoll",
    image: day1Img,
    text:
      "Introspection is the trick. Understand what you want, why you want it and what it will do for you. This is a critical factor, and as such, is probably the most difficult step. For this reason, most people never complete this aspect – then wonder why life is so difficult!",
  },
  {
    id: 2,
    title: "Day2 : male - South Males Atoll",
    image: day2Img,
    text:
      "Introspection is the trick. Understand what you want, why you want it and what it will do for you. This is a critical factor, and as such, is probably the most difficult step. For this reason, most people never complete this aspect – then wonder why life is so difficult!",
  },
  {
    id: 3,
    title: "Day3 : male - South Males Atoll",
    image: day3Img,
    text:
      "Introspection is the trick. Understand what you want, why you want it and what it will do for you. This is a critical factor, and as such, is probably the most difficult step. For this reason, most people never complete this aspect – then wonder why life is so difficult!",
  },
  {
    id: 4,
    title: "Day4 : male - South Males Atoll",
    image: day4Img,
    text:
      "Introspection is the trick. Understand what you want, why you want it and what it will do for you. This is a critical factor, and as such, is probably the most difficult step. For this reason, most people never complete this aspect – then wonder why life is so difficult!",
  },
  {
    id: 5,
    title: "Day5 : male - South Males Atoll",
    image: day5Img,
    text:
      "Introspection is the trick. Understand what you want, why you want it and what it will do for you. This is a critical factor, and as such, is probably the most difficult step. For this reason, most people never complete this aspect – then wonder why life is so difficult!",
  },
];

export default function DataList() {
  const { id } = useParams();
  const trip = TRIP_LIST.find((item) => item.id === Number(id));

  /* ---- Dual range slider state ---- */
  const [minPrice, setMinPrice] = useState(100);
  const [maxPrice, setMaxPrice] = useState(900);
  const priceMin = 0;
  const priceMax = 1000;

  /* ---- Location card toggle (default open) ---- */
  const [isLocationOpen, setIsLocationOpen] = useState(true);

  /* ---- Day accordion state (default open Day2) ---- */
  const [openDay, setOpenDay] = useState(1);

  const handleMinChange = (e) => {
    const val = Math.min(Number(e.target.value), maxPrice - 10);
    setMinPrice(val);
  };
  const handleMaxChange = (e) => {
    const val = Math.max(Number(e.target.value), minPrice + 10);
    setMaxPrice(val);
  };

  const [reviewRating, setReviewRating] = useState(5);

  if (!trip) {
    return <p className="not-found">존재하지 않는 여행 상품입니다.</p>;
  }

  /* "4.3/5" 형태의 문자열에서 점수(4.3)만 숫자로 추출 */
  const ratingScore = parseFloat(trip.rating) || 0;

  return (
    <>
      <SubBanner pageTitle="Tour Details" />
      <section className="data-detail__container">
        {/* ---------- Header ---------- */}
        <header className="detail-header">
          <h2 className="detail-title">{trip.title}</h2>
          <img
            src={trip.flagUrl}
            alt={`${trip.title} 국기`}
            className="detail-flag"
          />
        </header>

        {/* ---------- Meta line ---------- */}
        <div className="detail-meta">
          <div className="meta-left">
            <span className="meta-item" aria-label="기간">
              <span className="icon" aria-hidden="true">
                <svg stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 15 15" className="text-gray-500" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M4.5 1C4.77614 1 5 1.22386 5 1.5V2H10V1.5C10 1.22386 10.2239 1 10.5 1C10.7761 1 11 1.22386 11 1.5V2H12.5C13.3284 2 14 2.67157 14 3.5V12.5C14 13.3284 13.3284 14 12.5 14H2.5C1.67157 14 1 13.3284 1 12.5V3.5C1 2.67157 1.67157 2 2.5 2H4V1.5C4 1.22386 4.22386 1 4.5 1ZM10 3V3.5C10 3.77614 10.2239 4 10.5 4C10.7761 4 11 3.77614 11 3.5V3H12.5C12.7761 3 13 3.22386 13 3.5V5H2V3.5C2 3.22386 2.22386 3 2.5 3H4V3.5C4 3.77614 4.22386 4 4.5 4C4.77614 4 5 3.77614 5 3.5V3H10ZM2 6V12.5C2 12.7761 2.22386 13 2.5 13H12.5C12.7761 13 13 12.7761 13 12.5V6H2ZM7 7.5C7 7.22386 7.22386 7 7.5 7C7.77614 7 8 7.22386 8 7.5C8 7.77614 7.77614 8 7.5 8C7.22386 8 7 7.77614 7 7.5ZM9.5 7C9.22386 7 9 7.22386 9 7.5C9 7.77614 9.22386 8 9.5 8C9.77614 8 10 7.77614 10 7.5C10 7.22386 9.77614 7 9.5 7ZM11 7.5C11 7.22386 11.2239 7 11.5 7C11.7761 7 12 7.22386 12 7.5C12 7.77614 11.7761 8 11.5 8C11.2239 8 11 7.77614 11 7.5ZM11.5 9C11.2239 9 11 9.22386 11 9.5C11 9.77614 11.2239 10 11.5 10C11.7761 10 12 9.77614 12 9.5C12 9.22386 11.7761 9 11.5 9ZM9 9.5C9 9.22386 9.22386 9 9.5 9C9.77614 9 10 9.22386 10 9.5C10 9.77614 9.77614 10 9.5 10C9.22386 10 9 9.77614 9 9.5ZM7.5 9C7.22386 9 7 9.22386 7 9.5C7 9.77614 7.22386 10 7.5 10C7.77614 10 8 9.77614 8 9.5C8 9.22386 7.77614 9 7.5 9ZM5 9.5C5 9.22386 5.22386 9 5.5 9C5.77614 9 6 9.22386 6 9.5C6 9.77614 5.77614 10 5.5 10C5.22386 10 5 9.77614 5 9.5ZM3.5 9C3.22386 9 3 9.22386 3 9.5C3 9.77614 3.22386 10 3.5 10C3.77614 10 4 9.77614 4 9.5C4 9.22386 3.77614 9 3.5 9ZM3 11.5C3 11.2239 3.22386 11 3.5 11C3.77614 11 4 11.2239 4 11.5C4 11.7761 3.77614 12 3.5 12C3.22386 12 3 11.7761 3 11.5ZM5.5 11C5.22386 11 5 11.2239 5 11.5C5 11.7761 5.22386 12 5.5 12C5.77614 12 6 11.7761 6 11.5C6 11.2239 5.77614 11 5.5 11ZM7 11.5C7 11.2239 7.22386 11 7.5 11C7.77614 11 8 11.2239 8 11.5C8 11.7761 7.77614 12 7.5 12C7.22386 12 7 11.7761 7 11.5ZM9.5 11C9.22386 11 9 11.2239 9 11.5C9 11.7761 9.22386 12 9.5 12C9.77614 12 10 11.7761 10 11.5C10 11.2239 9.77614 11 9.5 11Z" fill="currentColor"></path></svg>
              </span>{" "}
              {trip.duration}
            </span>
            <span className="meta-item" aria-label="평점">
              <span className="icon" aria-hidden="true">
                ⭐
              </span>{" "}
              {trip.rating}
            </span>
            <span className="meta-item" aria-label="위치">
              <span className="icon" aria-hidden="true">
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" className="text-gray-500" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg>
              </span>{" "}
              {trip.address}
            </span>
          </div>
          <div className="meta-right">
            {trip.originalPrice && (
              <span className="original-price">{trip.originalPrice}</span>
            )}
            <span className="final-price">{trip.price}</span>
            <button className="badge" aria-label="Verified Tour">
              Verified Tour
            </button>
          </div>
        </div>

        {/* ---------- Action buttons ---------- */}
        <div className="action-bar" role="group" aria-label="액션 버튼">
          <button className="action-btn">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"></path></svg>
            Save</button>
          <button className="action-btn">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path d="M400 480a16 16 0 0 1-10.63-4L256 357.41 122.63 476A16 16 0 0 1 96 464V96a64.07 64.07 0 0 1 64-64h192a64.07 64.07 0 0 1 64 64v368a16 16 0 0 1-16 16z"></path></svg>
            Bookmark</button>
          <button className="action-btn">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z"></path></svg>
            Share</button>
          <button className="action-btn">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path d="M18 3a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-4.724l-4.762 2.857a1 1 0 0 1 -1.508 -.743l-.006 -.114v-2h-1a4 4 0 0 1 -3.995 -3.8l-.005 -.2v-8a4 4 0 0 1 4 -4zm-6 10a1 1 0 0 0 -1 1v.01a1 1 0 0 0 2 0v-.01a1 1 0 0 0 -1 -1m0 -6a1 1 0 0 0 -1 1v3a1 1 0 0 0 2 0v-3a1 1 0 0 0 -1 -1"></path></svg>
            Report</button>
        </div>

        {/* ---------- Main content layout ---------- */}
        <div className="detail-body">
          {/* Left main area */}
          <article className="detail-main">
            <div className="description-box">
              <img
                src={trip.thumbnail}
                alt={trip.title}
                className="detail-thumbnail"
              />
              <section>
                <h3 className="section-title">Listing Description</h3>
                <p>{trip.description}</p>
              </section>
            </div>

            {/* Rating Card */}
            <section className="rating-card" aria-labelledby="rating-title">
              <h3 id="rating-title" className="rating-title">
                Listing Description
              </h3>
              {/* Summary bar */}
              <div className="rating-summary">
                <div className="summary-left">
                  <span className="rating-badge">{trip.rating}</span>
                  <span className="rating-count">12 ratings</span>
                </div>
                <div
                  className="summary-right"
                  role="img"
                  aria-label={`5점 만점에 ${ratingScore}점`}
                >
                  {[...Array(5)].map((_, i) => {
                    /* i번째 별이 채워질 비율 (0~100%) */
                    const fillPercent = Math.min(Math.max(ratingScore - i, 0), 1) * 100;
                    return (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id={`summary-star-${i}`}>
                            <stop offset={`${fillPercent}%`} stopColor="#FFC107" />
                            <stop offset={`${fillPercent}%`} stopColor="#d1d5db" />
                          </linearGradient>
                        </defs>
                        <path
                          fill={`url(#summary-star-${i})`}
                          d="M12 .587l3.668 7.568L24 9.423l-6 5.847L19.335 24 12 20.013 4.665 24 6 15.27 0 9.423l8.332-1.268z"
                        />
                      </svg>
                    );
                  })}
                </div>
              </div>

              {/* Rating grid */}
              <div className="rating-grid">
                {RATING_ITEMS.map((item) => (
                  <div key={item.label} className="rating-item">
                    <div className="rating-label">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div
                      className="rating-bar"
                      role="progressbar"
                      aria-valuenow={item.value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.label} ${item.value}%`}
                    >
                      <div
                        className="rating-fill"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ---- Booking Accordion (new) ---- */}
            <section
              className="booking-accordion"
              aria-labelledby="booking-accordion-title"
            >
              <h3 id="booking-accordion-title">Booking</h3>
              <ul className="day-list">
                {DAY_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="day-toggle"
                      aria-expanded={openDay === item.id}
                      aria-controls={`day-panel-${item.id}`}
                      id={`day-btn-${item.id}`}
                      onClick={() =>
                        setOpenDay(openDay === item.id ? null : item.id)
                      }
                    >
                      {openDay === item.id ? (
                        /* Open icon – mint circle + pin */
                        <svg
                          aria-hidden="true"
                          width="24"
                          height="24"
                          viewBox="0 0 32 32"
                        >
                          <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
                          <path
                            d="M16 9 L16 23 M9 16 L23 16"
                            stroke="#fff"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        /* Closed icon – gray circle with inner white circle */
                        <svg
                          aria-hidden="true"
                          width="24"
                          height="24"
                          viewBox="0 0 32 32"
                        >
                          <circle cx="16" cy="16" r="16" fill="#6b7280" />
                          <circle cx="16" cy="16" r="8" fill="#fff" />
                        </svg>
                      )}
                      <span>{item.title}</span>
                    </button>

                    {openDay === item.id && (
                      <div
                        id={`day-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`day-btn-${item.id}`}
                        className="day-panel"
                      >
                        <img
                          src={item.image}
                          alt={`${item.title} 여행 사진`}
                        />
                        <p>{item.text}</p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            {/* ---------- Gallery Card ---------- */}
            <section className="gallery-card" aria-labelledby="gallery-title">
              <h3 id="gallery-title">Form Our Gallery</h3>
              <div className="gallery-grid">
                <img src={gallery1} alt="갤러리 이미지 1" className="gallery-img large" />
                <img src={gallery2} alt="갤러리 이미지 2" className="gallery-img" />
                <img src={gallery3} alt="갤러리 이미지 3" className="gallery-img" />
                <img src={gallery4} alt="갤러리 이미지 4" className="gallery-img" />
                <img src={gallery5} alt="갤러리 이미지 5" className="gallery-img" />
              </div>
            </section>

            {/* ---------- Listing Map Card ---------- */}
            <section className="listing-map-card" aria-labelledby="listing-map-title">
              <h3 id="listing-map-title">Listing Location</h3>
              <iframe
                src="https://maps.google.com/maps?q=El%20Chalt%C3%A9n&z=14&output=embed"
                title="El Chaltén 여행지 위치 지도"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="listing-map-iframe"
              ></iframe>
            </section>

            {/* ---------- Review Card ---------- */}
            <section className="review-card" aria-labelledby="review-title">
              <h3 id="review-title">Add a Review</h3>

              {/* Rating stars */}
              <div
                className="rating-group"
                role="group"
                aria-label="별점 선택"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`${n}점`}
                    aria-pressed={reviewRating >= n}
                    onClick={() => setReviewRating(n)}
                    className="star-button"
                  >
                    <svg
                      aria-hidden="true"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill={reviewRating >= n ? '#FFC107' : '#d1d5db'}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 .587l3.668 7.568L24 9.423l-6 5.847 1.416 8.27L12 18.896l-7.416 4.644L6 15.27 0 9.423l8.332-1.268L12 .587z"/>
                    </svg>
                  </button>
                ))}
              </div>

              {/* Review form */}
              <form className="review-form" onSubmit={(e) => e.preventDefault()}>
                <div className="review-grid">
                  <div className="field">
                    <label htmlFor="rv-name">Your Name</label>
                    <input id="rv-name" type="text" placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="rv-email">Your email</label>
                    <input id="rv-email" type="email" placeholder="Your email" />
                  </div>
                  <div className="field">
                    <label htmlFor="rv-subject">Subject</label>
                    <input id="rv-subject" type="text" placeholder="Subject" />
                  </div>
                </div>

                <div className="field message-field">
                  <label htmlFor="rv-message">Your Message</label>
                  <textarea
                    id="rv-message"
                    rows="6"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button type="submit">Submit</button>
              </form>
            </section>
          </article>

          {/* Right sidebar */}
          <aside className="sidebar">
            {/* Booking Card */}
            <div className="card booking-card">
              <h3 className="card-title">Booking</h3>
              <label htmlFor="checkin" className="input-label">
                체크인 날짜
              </label>
              <input
                type="date"
                id="checkin"
                name="checkin"
                className="input-field"
                aria-label="체크인 날짜"
              />
              <label htmlFor="checkout" className="input-label">
                체크아웃 날짜
              </label>
              <input
                type="date"
                id="checkout"
                name="checkout"
                className="input-field"
                aria-label="체크아웃 날짜"
              />
              <label htmlFor="adults" className="input-label">
                Adults
              </label>
              <select
                id="adults"
                name="adults"
                className="select-field"
                aria-label="성인 인원"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
              <label htmlFor="children" className="input-label">
                Children
              </label>
              <select
                id="children"
                name="children"
                className="select-field"
                aria-label="어린이 인원"
              >
                {[0, 1, 2, 3].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
              <button className="primary-btn">Request Booking</button>
            </div>

            {/* Price Filter Card */}
            <div className="card price-card">
              <h3 className="card-title">Price</h3>
              <label htmlFor="price-range" className="input-label">
                Select Price Range
              </label>
              <div className="slider-wrapper">
                <div className="slider-track" />
                <div
                  className="slider-range"
                  style={{
                    left: `${((minPrice - priceMin) / (priceMax - priceMin)) *
                      100}%`,
                    width: `${((maxPrice - minPrice) / (priceMax - priceMin)) *
                      100}%`,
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
              <button className="primary-btn">Request Booking</button>
            </div>

            {/* Location Card */}
            <section className="location-card" aria-labelledby="location-title">
              <header className="location-header">
                <h3 id="location-title">Location</h3>
              </header>
              {isLocationOpen && (
                <div id="location-body" className="location-body">
                  <iframe
                    src="https://maps.google.com/maps?q=El%20Chalt%C3%A9n&z=12&output=embed"
                    title="El Chaltén 위치 지도"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="location-iframe"
                  ></iframe>

                  <dl className="contact-dl">
                    <div className="contact-item">
                      <dt>Address:</dt>
                      <dd>2014 West Arnold St. New York</dd>
                    </div>
                    <div className="contact-item">
                      <dt>Website:</dt>
                      <dd>potenzaglosolutions.com</dd>
                    </div>
                    <div className="contact-item">
                      <dt>Phone:</dt>
                      <dd>(123) 345-6788</dd>
                    </div>
                    <div className="contact-item">
                      <dt>Office Number:</dt>
                      <dd>(123) 345-6788</dd>
                    </div>
                  </dl>
                </div>
              )}
            </section>

            {/* Listing Location Card (Contact Form) */}
            <section
              className="listing-location-card"
              aria-labelledby="listing-location-title"
            >
              <h3 id="listing-location-title">Listing Location</h3>
              <form
                className="listing-form"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <label htmlFor="ll-name">Your Name</label>
                <input
                  id="ll-name"
                  type="text"
                  placeholder="Your name"
                  required
                />

                <label htmlFor="ll-email">Your email</label>
                <input
                  id="ll-email"
                  type="email"
                  placeholder="Your email"
                  required
                />

                <label htmlFor="ll-subject">Subject</label>
                <input
                  id="ll-subject"
                  type="text"
                  placeholder="Subject"
                  required
                />

                <button type="submit" className="listing-submit-btn">
                  Submit
                </button>
              </form>
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}

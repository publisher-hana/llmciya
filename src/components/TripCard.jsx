import React from 'react';
import { NavLink } from "react-router-dom";
import './TripCard.css';

function TripCard({
  id,
  thumbnail,
  title,
  flagUrl,
  address,
  duration,
  rating,
  originalPrice,
  price,
  description,
}) {
  return (
    <article className="trip-card">
      <div className='trip-card__image-wrapper'>
        <img
          src={thumbnail}
          alt={`${title} 여행지 전경`}
          className="trip-card__thumbnail"
        />
      </div>
      <div className="trip-card__body">
        <div className="trip-card__title-row">
          <h2 className="trip-card__title">{title}</h2>
          {flagUrl && (
            <img
              src={flagUrl}
              alt={`${title} 국기`}
              className="trip-card__flag"
            />
          )}
        </div>

        <div className="trip-card__address">
          <svg
            className="trip-card__icon"
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="currentColor"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          <span className="trip-card__address-text">{address}</span>
        </div>

        <div className="trip-card__info-price">
          <div className="trip-card__info">
            <svg
              className="trip-card__icon"
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
            >
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
            </svg>
            <span className="trip-card__duration">{duration}</span>
            <svg stroke="currentColor" fill="rgb(234, 179, 8)" strokeWidth="0" viewBox="0 0 576 512" height="20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path></svg>
            <span className="trip-card__rating">{rating}</span>
          </div>

          <div className="trip-card__price">
            {originalPrice && (
              <span className="trip-card__original-price">{originalPrice}</span>
            )}
            <span className="trip-card__final-price">{price}</span>
          </div>
        </div>

        <p className="trip-card__description">{description}</p>
      </div>

      <NavLink
          to={`/datalist/${id}`}
          className="trip-card__detail-btn"
          aria-label={`${title} 상세 보기`}
        >
          See Details
      </NavLink>
    </article>
  );
}

export default TripCard;

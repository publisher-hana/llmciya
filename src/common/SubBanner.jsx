import React from "react";
import { Link } from "react-router-dom";
import "./SubBanner.css";
import backImg from "../assets/images/back.jpg";
import bottomImg from "../assets/images/back2.png";

function SubBanner({ pageTitle = "Tour Details" }) {
  return (
    <section className="sub-banner" style={{ backgroundImage: `url(${backImg})` }}>
      {/* Dark overlay for readability */}
      <div className="sub-banner__overlay" aria-hidden="true" />

      {/* Bottom decorative image */}
      <img
        src={bottomImg}
        alt=""
        className="sub-banner__bottom-image"
        aria-hidden="true"
      />

      <div className="sub-banner__container">
        {/* Breadcrumb */}
        <nav aria-label="현재 위치" className="breadcrumb">
          <img
            src="https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/title-icon.png"
            alt=""
            className="breadcrumb__icon"
            aria-hidden="true"
          />
          <span
            className="breadcrumb__vertical-bar"
            aria-hidden="true"
          />
          <Link to="/" className="breadcrumb__link">
            HOME
          </Link>
          <span className="breadcrumb__divider" aria-hidden="true">
            /
          </span>
          <span
            className="breadcrumb__current"
            aria-current="page"
          >
            {pageTitle.toUpperCase()}
          </span>
        </nav>

        {/* Main title */}
        <h1 className="sub-banner__title">{pageTitle}</h1>
      </div>
    </section>
  );
}

export default SubBanner;

import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: add newsletter subscription logic
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* CTA Card Section */}
        <section className="footer__cta">
          {/* Card 1 - Travel Plan */}
          <div className="footer__card footer__card--primary">
            <svg
              aria-hidden="true"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <div className="footer__card-content">
              <h3>Travel Plan</h3>
              <p>
                Lorem ipsum dolor sit amet,
                <br />
                consectetur adipsicing
              </p>
            </div>
          </div>

          {/* Card 2 - Get Started */}
          <div className="footer__card footer__card--dark">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="50" width="50" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3.1 11.2a.5.5 0 0 1 .4-.2H6a.5.5 0 0 1 0 1H3.75L1.5 15h13l-2.25-3H10a.5.5 0 0 1 0-1h2.5a.5.5 0 0 1 .4.2l3 4a.5.5 0 0 1-.4.8H.5a.5.5 0 0 1-.4-.8z"></path><path fillRule="evenodd" d="M8 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 4a4 4 0 1 1 4.5 3.969V13.5a.5.5 0 0 1-1 0V7.97A4 4 0 0 1 4 3.999z"></path></svg>
            <div className="footer__card-content">
              <h3>Get Started</h3>
              <p>
                Lorem ipsum dolor sit amet,
                <br />
                consectetur adipsicing
              </p>
            </div>
          </div>
        </section>

        {/* Grid Section */}
        <section className="footer__grid">
          {/* Column 1 – Newsletter */}
          <div className="footer__col">
            <h2>Our Newsletter</h2>
            <p>
              Sign up to our Newsletter to get the latest news and offers.
            </p>
            <form className="footer__newsletter" onSubmit={handleSubmit}>
              <label htmlFor="footer-email" className="sr-only">
                이메일 주소
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="your email"
                required
              />
              <button type="submit">Get Notification</button>
            </form>
          </div>

          {/* Column 2 – Main Links */}
          <div className="footer__col">
            <h2>Main Links</h2>
            <nav aria-label="주요 링크">
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/tour">Tours</Link>
                </li>
                <li>
                  <Link to="/destination">Destinations</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <Link to="/shop">Shop</Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 3 – Support Links */}
          <div className="footer__col">
            <h2>Support Links</h2>
            <nav aria-label="고객 지원 링크">
              <ul>
                <li>
                  <a href="#">Terms of Use</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">FAQs</a>
                </li>
                <li>
                  <a href="#">Pricing &amp; Plan</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 4 – Contact */}
          <div className="footer__col">
            <h2>Contact Travel</h2>
            <address>
              <p>
                17504 Carlton Cuevas Rd,
                <br />
                Gulfport, MS, 39503
              </p>
              <a href="tel:+17042791249">+(704) 279-1249</a>
              <a href="mailto:letstalk@Ciyatrip.com">
                letstalk@Ciyatrip.com
              </a>
            </address>
          </div>
        </section>
      </div>
    </footer>
  );
}

export default Footer;

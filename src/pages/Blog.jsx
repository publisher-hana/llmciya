import React from 'react';
import { Link } from 'react-router-dom';
import SubBanner from '../common/SubBanner';
import mainImg from '../assets/images/blog/01.jpg';
import recent1 from '../assets/images/blog/02.jpg';
import recent2 from '../assets/images/blog/03.jpg';
import recent3 from '../assets/images/blog/05.jpg';
import authorImg from '../assets/images/blog/04.jpg';
import './Blog.css';

import avatar1 from '../assets/images/avatar/01.jpg';
import avatar2 from '../assets/images/avatar/02.jpg';
import avatar3 from '../assets/images/avatar/03.jpg';

const COMMENTS = [
  {
    id: 1,
    name: 'John Doe',
    avatar: avatar1,
    reply: false,
    text: 'The best way is to develop and follow a plan. Start with your goals in mind and then work backwards to develop the plan. What steps are required to get you to the goals.'
  },
  {
    id: 2,
    name: 'Paul Flavius',
    avatar: avatar2,
    reply: true,
    text: 'Make the plan as detailed as possible. Try to visualize and then plan for, every possible setback. Commit the plan to paper and then keep it with you at all times.'
  },
  {
    id: 3,
    name: 'Martin Smith',
    avatar: avatar3,
    reply: false,
    text: 'The best way is to develop and follow a plan. Start with your goals in mind and then work backwards to develop the plan. What steps are required to get you to the goals.'
  }
];

const RECENT_POSTS = [
  { id: 1, img: recent1, title: "We're National, the sunshine airline. Watch us shine." },
  { id: 2, img: recent2, title: 'You are now free to move about the country' },
  { id: 3, img: recent3, title: 'Exclusive holidays for the single traveler.' },
];

function Blog() {
  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <SubBanner pageTitle="Blog" />
      <section className="container" style={{ margin: '5rem auto' }}>
        <div className="blog__layout">
          {/* Left main column */}
          <div className="blog__main">
          <article className="blog__post box-shadow">
            <div className="blog__thumb">
              <img src={mainImg} alt="피사의 사탑 앞에서 웃고 있는 여행자" />
            </div>

            <div className="blog__meta">
              {/* Clock icon */}
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 7.25a.75.75 0 0 0-1.5 0v5.5c0 .27.144.518.378.651l3.5 2a.75.75 0 0 0 .744-1.302L12.5 12.315V7.25Z"></path><path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1ZM2.5 12a9.5 9.5 0 0 0 9.5 9.5 9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12 2.5 9.5 9.5 0 0 0 2.5 12Z"></path></svg>
              <time dateTime="2022-02-04">Feb 4, 2022</time>
              <span>By</span>
              <img src={authorImg} alt="" className="author-avatar" />
              <span>Sara Lisbon</span>
              {/* Comment icon */}
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z"></path></svg>
              <span aria-label="댓글 20개">20</span>
            </div>

            <h2 className="blog__title">
              We get the job done, on time and ata reasonable cost
            </h2>

            <p>
              Was this just another little prank, courtesy of a mischievous Universe? Or is it possible to get good
              things coming your way with only mild desire — maybe even a calm indifference? Many inspirational writers,
              including Napoleon Hill, have assured us that a burning desire is one of the prerequisites of acquiring a
              fortune.
            </p>

            <blockquote className="blog__quote">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" version="1.1" viewBox="0 0 16 16" height="38" width="26" xmlns="http://www.w3.org/2000/svg"><path d="M3.516 7c1.933 0 3.5 1.567 3.5 3.5s-1.567 3.5-3.5 3.5-3.5-1.567-3.5-3.5l-0.016-0.5c0-3.866 3.134-7 7-7v2c-1.336 0-2.591 0.52-3.536 1.464-0.182 0.182-0.348 0.375-0.497 0.578 0.179-0.028 0.362-0.043 0.548-0.043zM12.516 7c1.933 0 3.5 1.567 3.5 3.5s-1.567 3.5-3.5 3.5-3.5-1.567-3.5-3.5l-0.016-0.5c0-3.866 3.134-7 7-7v2c-1.336 0-2.591 0.52-3.536 1.464-0.182 0.182-0.348 0.375-0.497 0.578 0.179-0.028 0.362-0.043 0.549-0.043z"></path></svg>
              <p>
                Politics can be attributed to his perseverance to overcome his personal liabilities, and his desire to
                constantly become better. Next time you really want to achieve something, take time to focus on your own
                personal journal. What is your temptation that is standing in your way to greatness.
              </p>
            </blockquote>
          </article>

          <section className="blog__extra box-shadow">
            {/* Related Posts */}
            <h3 id="related-title" className="blog__extra-title">Related Posts</h3>
            <ul className="blog__related">
              <li>
                <a href="#">
                  <div className="blog__related-thumb">
                    <img src={recent1} alt="" />
                  </div>
                  <div className="blog__related-meta">
                    <svg aria-hidden="true" className="icon-clock" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M12.5 7.25a.75.75 0 0 0-1.5 0v5.5c0 .27.144.518.378.651l3.5 2a.75.75 0 0 0 .744-1.302L12.5 12.315V7.25Z"></path><path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1ZM2.5 12a9.5 9.5 0 0 0 9.5 9.5 9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12 2.5 9.5 9.5 0 0 0 2.5 12Z"></path></svg>
                    <time dateTime="2022-02-04">Feb 4, 2022</time>
                    <span>By</span>
                    <img src={authorImg} alt="" className="blog__author-avatar" />
                    <span>Sara Lisbon</span>
                    <svg aria-hidden="true" className="icon-comment" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z"></path></svg>
                    <span>20</span>
                  </div>
                  <h4 className="blog__related-title">We're National, the sunshine airline. Watch us shine.</h4>
                </a>
              </li>
              <li>
                <a href="#">
                  <div className="blog__related-thumb">
                    <img src={recent2} alt="" />
                  </div>
                  <div className="blog__related-meta">
                    <svg aria-hidden="true" className="icon-clock" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M12.5 7.25a.75.75 0 0 0-1.5 0v5.5c0 .27.144.518.378.651l3.5 2a.75.75 0 0 0 .744-1.302L12.5 12.315V7.25Z"></path><path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1ZM2.5 12a9.5 9.5 0 0 0 9.5 9.5 9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12 2.5 9.5 9.5 0 0 0 2.5 12Z"></path></svg>
                    <time dateTime="2022-02-04">Feb 4, 2022</time>
                    <span>By</span>
                    <img src={authorImg} alt="" className="blog__author-avatar" />
                    <span>Sara Lisbon</span>
                    <svg aria-hidden="true" className="icon-comment" viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M256 32C114.6 32 0 125.1 0 240c0 47.6 19.9 91.2 52.9 126.3C38 405.7 7 439.1 6.5 439.5c-6.6 7-8.4 17.2-4.6 26S14.4 480 24 480c61.5 0 110-25.7 139.1-46.3C192 442.8 223.2 448 256 448c141.4 0 256-93.1 256-208S397.4 32 256 32zm0 368c-26.7 0-53.1-4.1-78.4-12.1l-22.7-7.2-19.5 13.8c-14.3 10.1-33.9 21.4-57.5 29 7.3-12.1 14.4-25.7 19.9-40.2l10.6-28.1-20.6-21.8C69.7 314.1 48 282.2 48 240c0-88.2 93.3-160 208-160s208 71.8 208 160-93.3 160-208 160z"></path></svg>
                    <span>20</span>
                  </div>
                  <h4 className="blog__related-title">You are now free to move about the country</h4>
                </a>
              </li>
            </ul>

            <hr className="blog__separator" />

            {/* Comments */}
            <h3 className="blog__comments-title">
              Comments <small>(3)</small>
            </h3>
            <ul className="blog__comments">
              {COMMENTS.map(comment => (
                <li
                  key={comment.id}
                  className={`blog__comment-item${comment.reply ? ' blog__comment-reply' : ''}`}
                >
                  <img src={comment.avatar} alt="" className="blog__comment-avatar" />
                  <div className="blog__comment-box">
                    <strong className="blog__comment-author">{comment.name}</strong>
                    <p className="blog__comment-text">{comment.text}</p>
                    <button type="button" className="blog__reply-btn">Replay</button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Leave a Reply */}
            <h3 className="blog__reply-title">Leave a Reply</h3>
            <p className="blog__reply-desc">Your email address will not be published.</p>
            <form className="blog__reply-form" onSubmit={e => e.preventDefault()}>
              <div className="blog__reply-fields">
                <label htmlFor="rp-name" className="sr-only">이름</label>
                <input id="rp-name" type="text" placeholder="name" />
                <label htmlFor="rp-email" className="sr-only">이메일</label>
                <input id="rp-email" type="email" placeholder="email" />
                <label htmlFor="rp-web" className="sr-only">Website</label>
                <input id="rp-web" type="url" placeholder="Website" />
              </div>
              <div className="blog__reply-comment">
                <label htmlFor="rp-comment" className="sr-only">댓글</label>
                <textarea id="rp-comment" placeholder="Comment" />
              </div>
              <button type="submit" className="blog__reply-submit">Post Comment</button>
            </form>
          </section>
          </div>

          {/* Right sidebar */}
          <aside className="blog__sidebar" aria-label="블로그 사이드바">
            {/* Search widget */}
            <section className="blog__widget box-shadow" aria-labelledby="blog-search-title">
              <h3 id="blog-search-title">Search</h3>
              <form role="search" onSubmit={handleSearch} className="blog__search-form">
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

            {/* Recent posts widget */}
            <section className="blog__widget box-shadow" aria-labelledby="blog-recent-title">
              <h3 id="blog-recent-title">Recent Posts</h3>
              <ul className="recent-list">
                {RECENT_POSTS.map((post) => (
                  <li key={post.id}>
                    <a href="#">
                      <img src={post.img} alt="" />
                      <div className="recent-text">
                        <span className='recent-meta'>
                          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 7.25a.75.75 0 0 0-1.5 0v5.5c0 .27.144.518.378.651l3.5 2a.75.75 0 0 0 .744-1.302L12.5 12.315V7.25Z"></path><path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1ZM2.5 12a9.5 9.5 0 0 0 9.5 9.5 9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12 2.5 9.5 9.5 0 0 0 2.5 12Z"></path></svg>
                          <time dateTime="2022-02-04">Feb 4, 2022</time>
                          <span>By</span>
                        </span>
                        <p>{post.title}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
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
          </aside>
        </div>
      </section>
    </>
  );
}

export default Blog;



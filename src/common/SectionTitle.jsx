import React from 'react';
import './SectionTitle.css';

function SectionTitle({ subTitle, titleLight, titleBold, description }) {
  return (
    <div className="section-title-container">
      {/* 1단: 서브 타이틀 영역 */}
      <div className="section-subtitle">
        <img
          src="https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/title-icon.png"
          alt=""
          aria-hidden="true"
        />
        <div className="title-bar" aria-hidden="true" />
        <span className="subtitle-text">{subTitle}</span>
      </div>

      {/* 2단: 메인 타이틀 */}
      <h2 className="section-main-title">
        <span className="title-light">{titleLight} </span>
        <span className="title-bold">{titleBold}</span>
      </h2>

      {/* 3단: 설명 문구 (선택적) */}
      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

export default SectionTitle;

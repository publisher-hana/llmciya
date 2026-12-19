import React from 'react';
import { Link } from 'react-router-dom';
import SubBanner from '../common/SubBanner';
import SectionTitle from '../common/SectionTitle';
import './Destination.css';

import d01 from '../assets/images/destination/01.jpg';
import d02 from '../assets/images/destination/02.jpg';
import d03 from '../assets/images/destination/03.jpg';
import d04 from '../assets/images/destination/04.jpg';
import d05 from '../assets/images/destination/05.jpg';
import d06 from '../assets/images/destination/06.jpg';
import d19 from '../assets/images/destination/19.jpg';
import d20 from '../assets/images/destination/20.jpg';
import d21 from '../assets/images/destination/21.jpg';
import d22 from '../assets/images/destination/22.jpg';
import d23 from '../assets/images/destination/23.jpg';
import d24 from '../assets/images/destination/24.jpg';

import map01 from '../assets/images/destination/map-01.png';
import map02 from '../assets/images/destination/map-02.png';
import map03 from '../assets/images/destination/map-03.png';
import map04 from '../assets/images/destination/map-04.png';
import map05 from '../assets/images/destination/map-05.png';
import map06 from '../assets/images/destination/map-06.png';
import map07 from '../assets/images/destination/map-07.png';
import map08 from '../assets/images/destination/map-08.png';
import map09 from '../assets/images/destination/map-09.png';
import map10 from '../assets/images/destination/map-10.png';
import map11 from '../assets/images/destination/map-11.png';
import map12 from '../assets/images/destination/map-12.png';

const DESTINATIONS = [
  { id: 1, country: 'Italy', photo: d01, flag: map01 },
  { id: 2, country: 'Germany', photo: d02, flag: map02 },
  { id: 3, country: 'France', photo: d03, flag: map03 },
  { id: 4, country: 'India', photo: d04, flag: map04 },
  { id: 5, country: 'Brazil', photo: d05, flag: map05 },
  { id: 6, country: 'Australia', photo: d06, flag: map06 },
  { id: 7, country: 'Spain', photo: d19, flag: map07 },
  { id: 8, country: 'UAE', photo: d20, flag: map08 },
  { id: 9, country: 'Tahiti', photo: d21, flag: map09 },
  { id: 10, country: 'Mexico', photo: d22, flag: map10 },
  { id: 11, country: 'New Zealand', photo: d23, flag: map11 },
  { id: 12, country: 'Hawaii', photo: d24, flag: map12 },
];

const Destination = () => {
  return (
    <>
      <SubBanner pageTitle="Destination" />
      <section className="container" style={{ margin: '5rem auto' }}>
        <div className="destination__title">
          <SectionTitle
            subTitle="CHOOSE YOUR"
            titleLight="Choose"
            titleBold="Destination"
            description="Let success motivate you. Find a picture of what epitomizes success to you and then pull it out when you are in need."
          />
        </div>
        <ul className="destination__list">
          {DESTINATIONS.map(({ id, country, photo, flag }) => (
            <li key={id}>
              <Link
                to="/tour"
                className="destination__item"
                aria-label={`${country} 여행지 보기`}
              >
                <img src={photo} alt="" />
                <span className="destination__overlay">
                  <img src={flag} alt="" aria-hidden="true" />
                  <span>{country}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default Destination;

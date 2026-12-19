// src/data/tripData.js
import trip01 from '../assets/images/trip/01.jpg';
import trip02 from '../assets/images/trip/02.jpg';
import trip03 from '../assets/images/trip/03.jpg';
import trip04 from '../assets/images/trip/04.jpg';
import trip05 from '../assets/images/trip/05.jpg';
import trip06 from '../assets/images/trip/06.jpg';

export const TRIP_LIST = [
  {                      
    id: 1,
    thumbnail: trip01,
    title: 'Tokyo',
    flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/01.jpg',
    address: '17-4, Kaminarimon 2-chome, Taito-ku, Tokyo...',
    duration: 'Day',
    rating: '4/5',
    originalPrice: '$700',
    price: '$899',
    description: 'The bottom line is that we must shed the bad and replace with good beliefs.',
  },
  {
    id: 2,
    thumbnail: trip02,
    title: 'United Kingdom',
    flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/06.jpg',
    address: '19 The Lindens, Grantham, England, United K...',
    duration: 'Day',
    rating: '5/5',
    originalPrice: '$750',
    price: '$550',
    description: 'The bottom line is that we must shed the bad and replace with good beliefs.',
  },
  {
    id: 3,
    thumbnail: trip03,
    title: 'Rio',
    flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/02.jpg',
    address: 'Rua Americo Piola, 13- Horto Santo Antonio...',
    duration: 'Day',
    rating: '4.3/5',
    originalPrice: '$350',
    price: '$399',
    description: 'The price is something not necessarily defined as financial.',
  },
  {
      id: 4,
      thumbnail: trip04,
      title: 'Marsella',
      flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/03.jpg',
      address: '25 Place De L Eglise, Marseille, France...',
      duration: 'Day',
      rating: '4.3/5',
      price: '$970',
      description: 'We all carry a lot of baggage, thanks to our upbringing.',
    },
    {
      id: 5,
      thumbnail: trip05,
      title: 'United States',
      flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/04.jpg',
      address: '29 Cambridge Drive, Atwater, CA, 95301, Uni...',
      duration: 'Day',
      rating: '4.4/5',
      price: '$700',
      description: 'Step out on to the path to your left. Where there is no change.',
    },
    {
      id: 6,
      thumbnail: trip06,
      title: 'India',
      flagUrl: 'https://themes.potenzaglobalsolutions.com/html/ciyatrip/images/country-flags/05.jpg',
      address: '44 Kotkar Mandal Estate, Off Are Road Goreg...',
      duration: 'Day',
      rating: '4.3/5',
      price: '$850',
      description: 'Briefly imagine that you are not going to live and discover your unfulfilled dreams.',
    },
];
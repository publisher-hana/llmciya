import React from 'react'
import SubBanner from '../common/SubBanner'
import TripCard from '../components/TripCard'
import { TRIP_LIST } from "../data/tripData";
import SectionTitle from '../common/SectionTitle';

const Tour = () => {
  return (
    <>
      <SubBanner pageTitle="Tour List" />
      <section className="container" style={{margin: '5rem auto' }}>
        <SectionTitle
          subTitle="A SMILING AGENT FOR YOU"
          titleLight="The smiling"
          titleBold="Agent For Travel"
          description={"Figure out what you want, put a plan together to achieve it,\nunderstand the cost, believe in yourself then go and get it!"}
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {TRIP_LIST.map((item) => (
            <TripCard
              key={item.id}
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              flagUrl={item.flagUrl}
              address ={item.address}
              duration = {item.duration}
              rating={item.rating}
              originalPrice={item.originalPrice}
              price = {item.price}
              description = {item.description}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default Tour
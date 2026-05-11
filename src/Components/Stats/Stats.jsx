import React from 'react'
import "./Stats.css"

const statsData = [
  { number: 150, text: "Clients" },
  { number: 5, text: "Projects" },
  { number: 50, text: "Countries" },
  { number: 50, text: "Money" },
];

function Stats() {
  return (
    <div className='Stats'>
      <div className="main_title">Our Awesome Stats</div>
      <div className="container">
        {statsData.map((item, index) => (
          <div className="box" key={index}>
            <span className='number'>{item.number}</span>
            <span className='text'>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stats

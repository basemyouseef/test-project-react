import React from 'react'
import "./Features.css"
import Features1 from "../../imgs/features-01.jpg"
import Features2 from "../../imgs/features-02.jpg"
import Features3 from "../../imgs/features-03.jpg"

const features = [
  {
    img: Features1,
    title: "Time",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit harum hic veniam eligendi minima",
    link: "#"
  },
  {
    img: Features2,
    title: "Quality",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit harum hic veniam eligendi minima",
    link: "#"
  },
  {
    img: Features3,
    title: "Passion",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit harum hic veniam eligendi minima",
    link: "#"
  }
];

function Features() {
  return (
    <div className='Features'>
      <div className="container">
        <h2 className="main_title">Features</h2>
        <div className="row">
          {features.map((item, index) => (
            <div className="box" key={index}>
              <div className="images-box">
                <img src={item.img} alt={item.title} />
              </div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <a href={item.link}>More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features

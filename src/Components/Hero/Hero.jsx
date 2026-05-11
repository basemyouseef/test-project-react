import React from 'react'
import './Hero.css'
import landing from "../../imgs/landing-image.png"

function Hero() {
  return (
    <div className='Hero'>
      <div className="container">
        <div className="text">
          <h1>Lorem, ipsum dolor.</h1>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
            Qui voluptates reiciendis laborum eligendi esse unde, 
            hic nostrum quam pariatur, odio neque cum laudantium 
            perferendis vero eum quidem tempora dolorem voluptas.
          </p>
        </div>
        
        <div className="images">
          <img src={landing} alt="Landing" />
        </div>
        
        <a href="#articles" className="go-down">
          <i className="fas fa-angle-double-down fa-2x"></i>
        </a>
      </div>
    </div>
  )
}

export default Hero

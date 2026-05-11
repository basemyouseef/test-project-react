import React from 'react'
import "./Services.css"

const services = [
  { icon: "fas fa-shield-alt", title: "Security", link: "#" },
  { icon: "fas fa-tools", title: "Fixing Issues", link: "#" },
  { icon: "fas fa-code", title: "Coding", link: "#" },
  { icon: "fas fa-lock", title: "Security", link: "#" },
  { icon: "fas fa-user-shield", title: "Security", link: "#" },
  { icon: "fas fa-bullhorn", title: "Marketing", link: "#" },
];

function Services() {
  return (
    <div className='Services'>
      <div className="container">
        <div className="main_title">Services</div>
        <div className="row">
          {services.map((service, index) => (
            <div className="box" key={index}>
              <i className={service.icon}></i>
              <h3>{service.title}</h3>
              <div className="infom">
                <a href={service.link}>Details</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services

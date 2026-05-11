import React from 'react'
import "./Artical.css"
import img1 from "../../imgs/cat-01.jpg";
import img2 from "../../imgs/cat-02.jpg";
import img3 from "../../imgs/cat-03.jpg";
import img4 from "../../imgs/cat-04.jpg";
import img5 from "../../imgs/cat-05.jpg";
import img6 from "../../imgs/cat-06.jpg";
import img7 from "../../imgs/cat-07.jpg";
import img8 from "../../imgs/cat-08.jpg";

const articles = [
  { img: img1, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img2, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img3, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img4, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img5, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img6, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img7, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
  { img: img8, title: "Test Title", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quasi?" },
];

function Artical() {
  return (
    <div className='artical'>
      <div className="container">
        <h2 className="main_title">Artical</h2>
        <div className="row">
          {articles.map((item, index) => (
            <div className="box" key={index}>
              <img src={item.img} alt={item.title}/>
              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="info">
                <a href="#">Read More</a>
                <i className="fab fa-long-arrow-alt-right">{"==>"}</i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Artical

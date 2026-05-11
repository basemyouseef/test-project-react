import React from 'react'
import "./Gallery.css"
import img1 from "../../imgs/gallery-01.png";
import img2 from "../../imgs/gallery-02.png";
import img3 from "../../imgs/gallery-03.jpg";
import img4 from "../../imgs/gallery-04.png";
import img5 from "../../imgs/gallery-05.jpg";
import img6 from "../../imgs/gallery-06.png";

const galleryImages = [img1, img2, img3, img4, img5, img6];

function Gallery() {
  return (
    <div className='Gallery'>
      <div className="container">
        <h2 className="main_title">Gallery</h2>
        <div className="row">
          {galleryImages.map((image, index) => (
            <div className="box" key={index}>
              <div className="images">
                <img src={image} alt={`gallery-${index + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery

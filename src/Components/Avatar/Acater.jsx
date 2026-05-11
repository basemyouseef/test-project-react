import React from 'react'
import "./Avatar.css"
import avayar1 from "../../imgs/avatar-01.png";
import avayar2 from "../../imgs/avatar-02.png";
import avayar3 from "../../imgs/avatar-03.png";
import avayar4 from "../../imgs/avatar-04.png";
import avayar5 from "../../imgs/avatar-05.png";
import avayar6 from "../../imgs/avatar-06.png"; // خلي بالك إنك كنت مكرر الصورة الخامسة

const avatars = [
  { img: avayar1, name: "Basem Yousef", role: "Front end react" },
  { img: avayar2, name: "Basem Yousef", role: "Front end react" },
  { img: avayar3, name: "Basem Yousef", role: "Front end react" },
  { img: avayar4, name: "Basem Yousef", role: "Front end react" },
  { img: avayar5, name: "Basem Yousef", role: "Front end react" },
  { img: avayar6, name: "Basem Yousef", role: "Front end react" },
];

function Avatar() {
  return (
    <div className='Avatar'>
      <div className="container">
        <h2 className="main_title">Avatar</h2>
        <div className="row">
          {avatars.map((item, index) => (
            <div className="box" key={index}>
              <img src={item.img} alt="avatar" />
              <h2>{item.name}</h2>
              <span>{item.role}</span>
              <div className="rotat">
                <i><i className="mdi mdi-rotate-135"></i></i>
                <i><i className="mdi mdi-rotate-135"></i></i>
                <i><i className="mdi mdi-rotate-135"></i></i>
                <i><i className="mdi mdi-rotate-180"></i></i>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Maiores et reiciendis voluptatum, amet est natus quaerat ducimus
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Avatar

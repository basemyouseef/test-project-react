import React from "react";
import { Link } from "react-router";

function Header2() {
  const navlist = [
    { title: "Articles", link: "/Articles" },
    { title: "Gallery", link: "/Gallery" },
    { title: "Features", link: "/Features" },
    { title: "Other Link", link: "/Other Link" },
  ];
  return (
    <div className="Header2">
      <div className="container">
        <a  href="logo"> Basem</a>
        <ul className="main-nav">
          {navlist.map((item)=>(
            <li key={item.link}>
              <a href="">{item.title}</a>
              
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Header2;

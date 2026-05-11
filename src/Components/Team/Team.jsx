import React from "react";
import "./Team.css";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LinkIcon from "@mui/icons-material/Link";

import team1 from "../../imgs/team-01.jpg";
import team2 from "../../imgs/team-02.jpg";
import team3 from "../../imgs/team-03.jpg";
import team4 from "../../imgs/team-04.jpg";
import team5 from "../../imgs/team-05.png";
import team6 from "../../imgs/team-06.png";
import team7 from "../../imgs/team-07.jpg";
import team8 from "../../imgs/team-08.jpg";

const teamMembers = [
  { img: team1, name: "Basem", role: "Frontend Developer" },
  { img: team2, name: "Basem", role: "Frontend Developer" },
  { img: team3, name: "Basem", role: "Frontend Developer" },
  { img: team4, name: "Basem", role: "Frontend Developer" },
  { img: team5, name: "Basem", role: "Frontend Developer" },
  { img: team6, name: "Basem", role: "Frontend Developer" },
  { img: team7, name: "Basem", role: "Frontend Developer" },
  { img: team8, name: "Basem", role: "Frontend Developer" },
];

function Team() {
  return (
    <div className="Team">
      <div className="container">
        <h2 className="main_title">Team Members</h2>
        <div className="row">
          {teamMembers.map((member, index) => (
            <div className="box" key={index}>
              <div className="data">
                <img src={member.img} alt="team" />
                <div className="soical">
                  <a
                    href="https://www.facebook.com/basem.yousef.5243/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon style={{ color: "#1877f2" }} />
                  </a>
                  <a
                    href="https://wa.me/201287446788"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon style={{ color: "#25d366" }} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/YourProfile"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkIcon style={{ color: "#0a66c2" }} />
                  </a>
                </div>
              </div>
              <div className="infom">
                <h2>{member.name}</h2>
                <p>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Team;

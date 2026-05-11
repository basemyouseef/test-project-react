import React from "react";
import "./Skills.css";

import skills from "../../imgs/skills.png";
function Skills() {
  return (
    <div className="Skills">
      <h2 className="main_title">Skills</h2>

      <div className="container">
        <img src={skills} alt="" />
        <div className="Skills">
          <div className="Skill">
            <h2> HTML <span>80%</span></h2>
            <div className="porgress">
              <span style={{ width: "80%" }}></span>
            </div>{" "}
          </div>
          <div className="Skill">
            <h2>
              Css <span>50%</span>
            </h2>
            <div className="porgress">
              <span style={{ width: "50%" }}></span>
            </div>{" "}
          </div>
          <div className="Skill">
            <h2>
              Java Script <span>70%</span>
            </h2>
            <div className="porgress">
              <span style={{ width: "70%" }}></span>
            </div>{" "}
          </div>
          <div className="Skill">
            <h2>
              React <span>90</span>
            </h2>
            <div className="porgress">
              <span style={{ width: "80%" }}></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;

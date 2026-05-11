import React from 'react'
import "./Work.css"
import work from "../../imgs/work-steps.png"
import work1 from "../../imgs/work-steps-1.png"
import work2 from "../../imgs/work-steps-2.png"
import work3 from "../../imgs/work-steps-3.png"

const workSteps = [
  {
    img: work3,
    title: "Development",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur unde, natus modi est repudiandae eum praesentium illum at ipsa tenetur nesciunt minima quisquam facere consectetur iusto incidunt et officia a."
  },
  {
    img: work2,
    title: "Business Analysis",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur unde, natus modi est repudiandae eum praesentium illum at ipsa tenetur nesciunt minima quisquam facere consectetur iusto incidunt et officia a."
  },
  {
    img: work1,
    title: "Architecture",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur unde, natus modi est repudiandae eum praesentium illum at ipsa tenetur nesciunt minima quisquam facere consectetur iusto incidunt et officia a."
  }
];

function Work() {
  return (
    <div className='work'>
      <h2 className="main_title">How It Works ?</h2>
      <div className="container">
        <img src={work} alt="work steps" />
        <div className="infom">
          {workSteps.map((step, index) => (
            <div className="box" key={index}>
              <img className='image' src={step.img} alt={step.title} />
              <div className="text">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Work

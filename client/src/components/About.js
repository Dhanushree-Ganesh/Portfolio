import React from 'react'
import "./About.css"
const About = () => {
  return (
    <>
      <div className="container mb3 about_container" style={{ minHeight: "100%" }}>
        <div className="container main_container d-flex justify-content-around flex-warp">
          <div className="left_container mt-5" style={{ width: 500 }}>
            <h2>Meet Dhanushree G</h2>
            <p style={{ color: "#666", letterSpacing: ".5px", marginTop: 2, lineHeight: 2 }}>Hello! I am Dhanushree G, currently pursuing Computer Science and Engineering at Alva's Institute of Engineering and Technology. I have experience in programming languages such as Java, C, Python, HTML, CSS, along with strong knowledge of Database Management Systems, Data Structures, Algorithms, and Software Design.

              I am passionate about learning new technologies and coding languages. Besides academics, I enjoy dancing and reading books. My goal is to become a Software Engineer at Deloitte, where I can apply my skills and grow as a professional.</p>
          </div>
          <div className="right_container">
            <img src="Dhanu.jpg" alt="" />
          </div>
        </div>
      </div>

    </>

  )
}

export default About
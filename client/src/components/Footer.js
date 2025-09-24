import React from 'react'
import "./footer.css"
const Footer = () => {

  const year = new Date().getFullYear()
  return (
    <>
    <div className="footer">
      <div className="container footer_container d-flex justify-content-around flex-warp">
        <div className="first mt-5">
          <h4>Dhanushree G</h4>
          <p>@ {year} Dhanushree G All right reserved</p>
          <p className='d-flex'>
            <i class='fa-brands fa-instagram'></i>
            <i class='fa-brands fa-facebook mx-3'></i>
          </p>
        </div>
        <div className="sencond mt-5">
          <h4>Get in Touch</h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <p>info@dhanushreeg.com</p>
          <p>+91 0123867455</p>

        </div>
        <div className="third mt-5">
          <h4>About</h4>
          <p>Resume</p>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Footer
import React from 'react';
import './footer.css';
import {FaFacebook} from 'react-icons/fa';
import {BsThreads} from 'react-icons/bs';
import {FaTwitter} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer>
      <a href='#' className='footer_logo'>EAGATOR</a>

      <ul className='permalinks'>
        <li><a href='#'>Home</a></li>
        <li><a href='#about'>About</a></li>
        <li><a href='#experience'>Experience</a></li>
        <li><a href='#services'>Services</a></li>
        <li><a href='#portfolio'>Portfolio</a></li>
        <li><a href='#testimonial'>Testimonial</a></li>
        <li><a href='#contact'>Contact</a></li>
      </ul>

      <div className="footer_socials">
        <a href='https://www.facebook.com/'><FaFacebook/></a>
        <a href='https://www.threads.net/?hl=en'><BsThreads/></a>
        <a href='https://twitter.com/?lang=en'><FaTwitter/></a>
      </div>

      <div className="footer_copyright">
        <small>&copy; EGATOR tutorials. All rights reserved.</small>
      </div>
    </footer>
  )
}

export default Footer

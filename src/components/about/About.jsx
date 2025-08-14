import React from 'react'
import './about.css';
import ME from '../../assets/assets/rocky-removebg-preview (1).png';
import {FaAward} from 'react-icons/fa';
import {FiUsers} from 'react-icons/fi';
import {GiFullFolder} from 'react-icons/gi';

const about = () => {
  return (
    <section id='about'>
      <h5>Go to Home</h5>
      <h2>About Me</h2>

      <div className="container about_container">
        <div className="about_me">
          <div className="about_me-img">
            <img src={ME}/>
          </div>
        </div>

        <div className="about_content">
          <div className="about_cards">
            <article className='about_card'>
              <FaAward className="about_icons"/>
              <h5>Experience</h5>
              <small> Have no experience yet!</small>
            </article>

            <article className='about_card'>
              <FiUsers className="about_icons"/>
              <h5>Clients</h5>
              <small> No clients</small>
            </article>

            <article className='about_card'>
              <GiFullFolder className="about_icons"/>
              <h5>Projects</h5>
              <small> 12+ projects</small>
            </article>
          </div>

          <p>I am a frontend developer with intermediate experience in HTML, CSS, JavaScript, React, and Bootstrap. I have worked on several projects using these technologies, focusing on creating responsive and user-friendly web applications.</p>

          <a href='#contact' className='btn bt-primary'>Let's talk</a>
        </div>
      </div>
    </section>
  )
}

export default about
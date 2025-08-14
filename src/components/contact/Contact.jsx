import React from 'react'
import './contact.css';
import {AiOutlineMail} from 'react-icons/ai';
import {FiInstagram} from 'react-icons/fi';
import {FaWhatsapp} from 'react-icons/fa';
import { useRef } from 'react';
import emailjs from 'emailjs-com';

const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_brodtn3', 'template_fjuawek', form.current,
        'xEYbjp1sSxxdtCOBS',)
  };

  return (
    <section id='contact'>
      <h5>Get in touch</h5>
      <h2>Contact me</h2>

      <div className="container contact_container">
        <div className="contact_options">
          <article className="contact_option">
            <AiOutlineMail className='contact_option-icons'/>
             <h4>Email</h4>
             <h5>subhambera123@gmail.com</h5>
             <a href='mailto:subhamrocky234@gmail.com'>Send a message</a>
          </article>

          <article className="contact_option">
            <FiInstagram className='contact_option-icons'/>
             <h4>Instagram</h4>
             <h5>subhambera123@gmail.com</h5>
             <a href='mailto:subhamrocky234@gmail.com'>Send a message</a>
          </article>

          <article className="contact_option">
            <FaWhatsapp className='contact_option-icons'/>
             <h4>What's App</h4>
             <h5>subhambera123@gmail.com</h5>
             <a href='mailto:subhamrocky234@gmail.com'>Send a message</a>
          </article>
        </div>
        {/* End Of Contact Options */}
        <form ref={form} onSubmit={sendEmail}>
          <input type ="text" name="name" placeholder="Your full name" required/>
          <input type='email' name='email' placeholder='Your email' required/>
          <textarea name='message' rows="7" placeholder='Your message' required/>
          <button type='submit' className='btn btn-primary'>Sends message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact;

// https://stupendous-tarsier-d06728.netlify.app/
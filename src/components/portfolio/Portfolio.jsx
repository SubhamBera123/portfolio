import React from 'react';
import './portfolio.css';
import IMG1 from '../../assets/assets/portfolio1.jpg';
import IMG2 from '../../assets/assets/portfolio2.jpg';
import IMG3 from '../../assets/assets/portfolio3.jpg';
import IMG4 from '../../assets/assets/portfolio4.jpg';
import IMG5 from '../../assets/assets/portfolio5.png';
import IMG6 from '../../assets/assets/portfolio6.jpg';

const Portfolio = () => {
  return (
    <section id='portfolio'>
      <h5>My recent work</h5>
      <h2>Portfolio</h2>
      <div className="container portfolio_container">
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG1} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
            <div className="portfolio_item-cta">
            <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
            <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
            </div>
        </article>
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG2} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
           <div className="portfolio_item-cta">
           <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
           <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
           </div>
        </article>
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG3} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
            <div className="portfolio_item-cta">
            <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
            <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
            </div>
        </article>
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG4} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
            <div className="portfolio_item-cta">
            <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
            <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
            </div>
        </article>
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG5} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
           <div className="portfolio_item-cta">
           <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
           <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
           </div>
        </article>
        <article className='portfolio_item'>
          <div className="portfolio_item-img">
              <img src={IMG6} alt=''/>
          </div>
          <h3>This is a portfolio item</h3>
            <div className="portfolio_item-cta">
            <a href='https://github.com/SubhamBera123' className='btn' target='_blank'>Git Hub</a>
            <a href='https://dribbble.com/' className='btn btn_primary' target='_blank'>Live demo</a>
            </div>
        </article>
      </div>
    </section>
  )
}

export default Portfolio
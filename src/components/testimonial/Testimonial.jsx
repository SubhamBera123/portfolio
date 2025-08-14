import React from 'react';
import './testimonial.css';
import AVTR1 from '../../assets/assets/avatar1.jpg';
import AVTR2 from '../../assets/assets/avatar2.jpg';
import AVTR3 from '../../assets/assets/avatar3.jpg';
import AVTR4 from '../../assets/assets/avatar4.jpg';

import { Pagination } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


const data = [
  {
    avatar : AVTR1,
    name: "Time Snow",
    review: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, laborum itaque! Quaerat sapiente quam at voluptate aliquid molestiae dolor fugit, ipsum rem maiores eos quasi adipisci dolorem quis, minus officia!Quae id deleniti consequuntur temporibus accusamus, recusandae aut dolore quo ipsum eligendi labore repudiandae ea totam quas, saepe ipsam fugit nihil doloribus. Sapiente ab cumque hic est, labore quidem aliquam!'
  },
  {
    avatar : AVTR2,
    name: "Time Snow",
    review: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, laborum itaque! Quaerat sapiente quam at voluptate aliquid molestiae dolor fugit, ipsum rem maiores eos quasi adipisci dolorem quis, minus officia!Quae id deleniti consequuntur temporibus accusamus, recusandae aut dolore quo ipsum eligendi labore repudiandae ea totam quas, saepe ipsam fugit nihil doloribus. Sapiente ab cumque hic est, labore quidem aliquam!'
  },
  {
    avatar : AVTR3,
    name: "Time Snow",
    review: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, laborum itaque! Quaerat sapiente quam at voluptate aliquid molestiae dolor fugit, ipsum rem maiores eos quasi adipisci dolorem quis, minus officia!Quae id deleniti consequuntur temporibus accusamus, recusandae aut dolore quo ipsum eligendi labore repudiandae ea totam quas, saepe ipsam fugit nihil doloribus. Sapiente ab cumque hic est, labore quidem aliquam!'
  },
  {
    avatar : AVTR4,
    name: "Time Snow",
    review: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, laborum itaque! Quaerat sapiente quam at voluptate aliquid molestiae dolor fugit, ipsum rem maiores eos quasi adipisci dolorem quis, minus officia!Quae id deleniti consequuntur temporibus accusamus, recusandae aut dolore quo ipsum eligendi labore repudiandae ea totam quas, saepe ipsam fugit nihil doloribus. Sapiente ab cumque hic est, labore quidem aliquam!'
  },
]
const Testimonial = () => {
  return (
    <section id='testimonial'>
      <h5>Review from Client</h5>
      <h2>Testimonial</h2>
      <Swiper className="container testimonial_container"
      // install Swiper modules
      modules={[Pagination]}
      spaceBetween={40}
      slidesPerView={1}
      pagination={{ clickable: true }}>
        {
          data.map(({avatar,name,review},index) =>{
            return(
            <SwiperSlide className='testimonial'>
          <div className="client_avatar">
            <img src={avatar} alt='The AVATAR one'/>
          </div>
          <h5 className='client_name'>{name}</h5>

            <small className='client_review'>
              {review}
            </small>
        </SwiperSlide>
            )
          })
        }
      </Swiper>
    </section>
  )
}

export default Testimonial
import React from 'react'
import {BsLinkedin} from 'react-icons/bs';
import {ImGithub} from 'react-icons/im';
import {SiCanva} from 'react-icons/si';

const HeaderSocials = () => {
  return (
    <div className="header_socials">
        <a href='https://in.linkedin.com' target='blank'><BsLinkedin/></a>
        <a href='https://github.com' target='blank'><ImGithub/></a>
        <a href='https://www.canva.com' target='blank'><SiCanva/></a>
    </div>
  )
}

export default HeaderSocials
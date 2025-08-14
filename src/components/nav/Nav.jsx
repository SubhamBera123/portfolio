import React from 'react';
import './nav.css';
import {FaHome} from 'react-icons/fa';
import {FaUser} from 'react-icons/fa';
import {FaBookReader} from 'react-icons/fa';
import {BiSolidContact} from 'react-icons/bi';
import {RiMessage2Fill} from 'react-icons/ri';
import { useState } from 'react';

const Nav = () => {

  const[activeNav,setActiveNav] = useState('#');
  return (
    <nav>
      <a href='#' onClick={()=>setActiveNav('#')} className={activeNav==='#'?'active':''}><FaHome/></a>
      <a href='#about' onClick={()=>setActiveNav('#about')} className={activeNav==='#about'?'active':''}><FaUser/></a>
      <a href='#experience' onClick={()=>setActiveNav('#experience')} className={activeNav==='#experience'?'active':''}><FaBookReader/></a>
      <a href='#contact' onClick={()=>setActiveNav('#contact')} className={activeNav==='#contact'?'active':''}><BiSolidContact/></a>
      <a href='#services' onClick={()=>setActiveNav('#services')} className={activeNav==='#services'?'active':''}><RiMessage2Fill/></a>
    </nav>
  )
}

export default Nav
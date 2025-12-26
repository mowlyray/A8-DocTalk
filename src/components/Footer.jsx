import React from 'react';
import { NavLink } from 'react-router';
import footerimg from '../assets/logo.png'
import facebookimg from '../assets/facebook.png'
import githubimg from '../assets/github.png'
import linkdinimg from '../assets//linkedIn.png'

const Footer = () => {
    return (
        <footer className='sm:py-[100px] py-10 bg-white flex flex-col justify-center items-center gap-[32px] mt-[80px] '>
        {/* logo */}
        <div className='flex items-center gap-4'>
              <img src={footerimg} alt="" className='w-[48px]'/>
              <h3 className='text-[#0F0F0F] text-3xl font-extrabold '>DocTalk</h3>
          </div>
           {/* Menu */}
           <div className='flex justify-center items-center gap-[48px] text-[#0F0F0F]/[70%] 
           font-medium text-lg pb-[32px] border-b border-b-[#0F0F0F]/[20%] w-[1061px]'>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/mybookings">My-Bookings</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
          </div>
          {/* social */}
         <div >
          <ul className="mt-[32px] flex justify-center items-center gap-[24px]">
          <li><a href="https://www.facebook.com/share/1A6M4g7MFw/"><img src={facebookimg} alt="" className="w-[30px]"/></a></li>
           <li><a href="https://github.com/mowlyray"><img src={githubimg} alt="" className="w-[30px]"/></a></li>
           <li><a href="https://www.linkedin.com/in/mowly-ray-700686267/"><img src={linkdinimg} alt="" className="w-[30px]"/></a></li>
          </ul>
         </div>
      </footer>
    );
};

export default Footer;
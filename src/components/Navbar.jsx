import React from 'react';
import { Link, NavLink } from 'react-router';
import logoimage from '../assets/logo.png';

const Navbar = () => {
    return (
        <div className="navbar bg-[#EFEFEF] shadow-sm">
        <div className="navbar-start">
         <div className="dropdown">
         <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul 
        tabIndex={0}
        className="menu menu-sm  dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2">
        <li ><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Home</NavLink></li>
        <li>
          <NavLink to='/mybookings' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>My-Bookings</NavLink>
        </li>
        <li><NavLink to='/blogs' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Blogs</NavLink></li>

        <li><NavLink to='/contact' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Contact Us</NavLink></li>


      </ul>
    </div>
    <div>
      <img className='lg:ml-16' src={logoimage} alt="logo" />
    </div>
    <Link to='/' className='font-bold text-3xl ml- p-4'>DocTalk</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">

      <li className='text-xl font-sans'><NavLink to='/' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Home</NavLink></li>

      <li className='text-xl font-sans'><NavLink to='/mybookings' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>My-Bookings</NavLink></li>

      <li className='text-xl font-sans'><NavLink to='/blogs' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Blogs</NavLink></li>

      <li className='text-xl font-sans'><NavLink to='/contact' className={({ isActive }) => (isActive ? 'font-bold underline' : '')}>Contact Us</NavLink></li>


    </ul>
  </div>
   <div className="navbar-end">
    <button className="btn mr-20 p-6 bg-[#176AE5] text-[#FFFFFF] rounded-3xl text-lg font-semibold">Emergency</button>
  </div>
  </div>
);
};

export default Navbar;
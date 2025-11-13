import React from 'react';
import { useEffect, useState } from "react";
import { Link, NavLink } from 'react-router';
import "../Header/Header.css"

const Header = () => {

    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

        useEffect(() => {
            document.body.dataset.theme = theme;
            localStorage.setItem("theme", theme);
        }, [theme]);

        const toggleTheme = () => {
            setTheme(theme === "light" ? "dark" : "light");
        };


    return (
        <div>
            <div className="navbar w-11/12 m-auto border-b-2 border-green-400">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100  rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink to="/" ><li>Home</li></NavLink>
        <NavLink to="/Courses" ><li>Courses</li></NavLink>
        <NavLink to="/Dashboard" ><li>Dashboard</li></NavLink>
      </ul>
    </div>
    <a href='/' className=" text-green-400 font-semibold text-xl">NextLearn</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <NavLink className={({isActive}) => isActive ? "text-green-400 font-bold underline" : "" } to="/" ><li className='mr-4' >Home</li></NavLink>
      <NavLink className={({isActive}) => isActive ? "text-green-400 font-bold underline" : "" } to="/Courses" ><li className='mr-4'>Courses</li></NavLink>
      <NavLink className={({isActive}) => isActive ? "text-green-400 font-bold underline" : "" } to="/Dashboard" ><li>Dashboard</li></NavLink>
    </ul>
  </div>
  <div className="navbar-end flex items-center gap-2">

    <button onClick={toggleTheme} className="btn btn-success btn-outline border-0 btn-circle"> {theme === "light" ? "🌞" : "🌙"} </button>
    <Link to={`/Register`}><button className="btn btn-outline btn-success">Login/Logout</button></Link>
  </div>
</div>
        </div>
    );
};

export default Header;




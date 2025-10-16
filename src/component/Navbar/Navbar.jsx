import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../../assets/logo.png";
import gitImg from "../../assets/github.png";
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-32 p-2 shadow"
          >
            <Link to="/">
              <li>Home</li>
            </Link>
            <Link to="/AllApps">
              <li>Apps</li>
            </Link>
             <Link to="/Install">
              <li>Install</li>
            </Link>
          </ul>
        </div>
       <Link to='/'>
        <div  className="flex items-center">
          <img className="h-[30px]" src={logoImg} alt="" />
          <a className="text-xl ml-1">HERO.IO</a>
        </div>
       </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-x-2">
          <Link to="/">
              <li>Home</li>
            </Link>

          <Link to="/AllApps">
            <li>Apps</li>
          </Link>
          <Link to="/Install">
              <li>Install</li>
            </Link>
        </ul>
      </div>
      <div className="navbar-end">
        <div className="p-4">
          <a href="https://github.com/Abdul-Ahad-CSE" target="_blank"
            className="
    inline-flex 
    items-center 
    px-5 
    py-2.5 
    bg-purple-600 
    hover:bg-purple-800 
    text-white 
    font-semibold 
    rounded-lg 
    shadow-lg 
    transition 
    duration-300
    focus:outline-none 
    focus:ring-2 
    focus:ring-purple-500 
    focus:ring-opacity-50
  "
          >
            <img src={gitImg} alt="GitHub logo" className="h-5 w-5 mr-2" />
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};
export default Navbar;

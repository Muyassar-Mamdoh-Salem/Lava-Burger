import React from "react";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-red-800 text-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center p-4 grid grid-cols-2">
     <img src="لوجو لافا برجر .jpg" alt="Lava Burger" className="w-20 h-20 hover:scale-105 transition"/>
        <ul className="flex gap-6">
          <li>
            <Link to="home" smooth duration={500} className="cursor-pointer hover:text-yellow-300">
              الرئيسية
            </Link>
          </li>
          <li>
            <Link to="menu" smooth duration={500} className="cursor-pointer hover:text-yellow-300">
              المنيو
            </Link>
          </li>
          <li>
            <Link to="about" smooth duration={500} className="cursor-pointer hover:text-yellow-300">
              من نحن
            </Link>
          </li>
          <li>
            <Link to="contact" smooth duration={500} className="cursor-pointer hover:text-yellow-300">
              تواصل
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

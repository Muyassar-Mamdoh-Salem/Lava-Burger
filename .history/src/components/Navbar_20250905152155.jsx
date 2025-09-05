import React from "react";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#ff3333] text-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <image src="https://img.icons8.com/ios-filled/50/000000/hamburger.png" alt="Lava Burger" className="w-10 h-10"/>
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

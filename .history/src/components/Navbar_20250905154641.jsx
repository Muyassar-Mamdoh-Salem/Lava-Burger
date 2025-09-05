import React, { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react"; // أيقونات القائمة

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full bg-red-800 text-white shadow-md z-50 mb-10">
      <div className="container mx-auto flex justify-between items-center p-4 ">
        {/* Logo */}
        <img
          src="./لوجو لافا برجر .jpg"
          alt="Lava Burger"
          className="w-20 h-20 hover:scale-105 transition"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          <li>
            <Link
              to="home"
              smooth
              duration={500}
              className="cursor-pointer hover:text-yellow-300"
            >
              الرئيسية
            </Link>
          </li>
          <li>
            <Link
              to="menu"
              smooth
              duration={500}
              className="cursor-pointer hover:text-yellow-300"
            >
              المنيو
            </Link>
          </li>
          <li>
            <Link
              to="about"
              smooth
              duration={500}
              className="cursor-pointer hover:text-yellow-300"
            >
              من نحن
            </Link>
          </li>
          <li>
            <Link
              to="contact"
              smooth
              duration={500}
              className="cursor-pointer hover:text-yellow-300"
            >
              تواصل
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-red-700 shadow-lg">
          <ul className="flex flex-col items-center gap-4 py-6">
            <li>
              <Link
                to="home"
                smooth
                duration={500}
                className="cursor-pointer hover:text-yellow-300"
                onClick={toggleMenu}
              >
                الرئيسية
              </Link>
            </li>
            <li>
              <Link
                to="menu"
                smooth
                duration={500}
                className="cursor-pointer hover:text-yellow-300"
                onClick={toggleMenu}
              >
                المنيو
              </Link>
            </li>
            <li>
              <Link
                to="about"
                smooth
                duration={500}
                className="cursor-pointer hover:text-yellow-300"
                onClick={toggleMenu}
              >
                من نحن
              </Link>
            </li>
            <li>
              <Link
                to="contact"
                smooth
                duration={500}
                className="cursor-pointer hover:text-yellow-300"
                onClick={toggleMenu}
              >
                تواصل
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

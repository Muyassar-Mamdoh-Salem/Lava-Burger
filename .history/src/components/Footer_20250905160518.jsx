import React from "react";
// import { Link } from "react-scroll";

function Footer() {
  return (
    <footer className="bg-red-600 text-white py-6 text-center">
      <p>© 2025 Lava Burger. جميع الحقوق محفوظة.</p>
     <p className="ml-9">
         تصميم وتطوير: 
 <a 
  href="https://www.facebook.com/MuyassarMamdoh" 
  target="_blank" 
  rel="noopener noreferrer" 
  className="hover:text-yellow-200 underline"
>
  ميسر ممدوح
</a>
     </p>
    

    </footer>
  );
}

export default Footer;

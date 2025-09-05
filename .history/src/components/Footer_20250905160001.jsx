import React from "react";
import { Link } from "react-scroll";

function Footer() {
  return (
    <footer className="bg-red-600 text-white py-6 text-center">
      <p>© 2025 Lava Burger. جميع الحقوق محفوظة.</p>
      <p>:تم تطوير الموقع بواسطة المهندس:<Link href="https://www.facebook.com/MuyassarMamdoh">ميسسر ممدوح</Link></p>
    </footer>
  );
}

export default Footer;

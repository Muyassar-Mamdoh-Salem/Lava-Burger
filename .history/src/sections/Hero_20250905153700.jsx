import React from "react";
import { Link } from "react-scroll";

function Hero() {
  return (
    <section
      id="home"
      className="h-screen grid grid-cols-2 justify-center-around items-center text-center bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 text-white relative"
    >
     
     <div>  
      <h2 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
        أهلاً بك في لافا برجر 🍔🔥
      </h2>
      <p className="text-lg md:text-xl mb-8">
        ألذ برجر بالنكهات النارية، جرب طعم البرجر اللي مايتنساش!
      </p>
      <Link
        to="menu"
        smooth
        duration={500}
        className="bg-yellow-300 text-red-700 font-bold px-6 py-3 rounded-full shadow-lg cursor-pointer hover:bg-yellow-400 transition"
      >
        اطلب الآن
      </Link>
      
      </div> 

         <div>
            <img src="صورة اسلام صاحب لافا .jpg" className="w-200 h-60" alt="" />
        </div>
    </section>
  );
}

export default Hero;

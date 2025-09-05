import React from "react";
import { Link } from "react-scroll";

function Hero() {
  return (
    <section
      id="home"
      className="h-screen grid md:grid-cols-2 sm:grid-cols-1 mt-50 gap-6  items-center text-center bg-orange-600"
    >
     
     <div>  
     <h2 className="mt-10 sm:mt-30 text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-[0_5px_5px_rgba(0,0,0,0.6)]">
  أهلاً بك في <span className="text-yellow-300">لافا برجر</span> 🍔🔥
</h2>

      <p className="text-lg md:text-xl mb-8">
        ألذ برجر بالنكهات النارية، جرب طعم البرجر اللي مايتنساش!
      </p>
      <Link
        to="contact"
        smooth
        duration={500}
        className="bg-yellow-300 text-red-700 font-bold px-6 py-3 rounded-full shadow-lg cursor-pointer hover:bg-yellow-400 transition"
      >
        اطلب الآن
      </Link>
      
      </div> 

         <div>
            <img src="صورة اسلام صاحب لافا .jpg"  className="w-[300px] h-80 object-cover rounded-xl shadow-lg sm:w-[400px] ml-10" alt="" />
        </div>
    </section>
  );
}

export default Hero;

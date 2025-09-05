import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="h-screen grid md:grid-cols-2 sm:grid-cols-1 gap-6 items-center text-center bg-orange-600 px-6"
    >
      {/* النص */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-[0_5px_5px_rgba(0,0,0,0.6)]"
        >
          أهلاً بك في{" "}
          <span className="text-yellow-300">لافا برجر</span> 🍔🔥
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl mb-8"
        >
          ألذ برجر بالنكهات النارية، جرب طعم البرجر اللي مايتنساش!
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="contact"
            smooth
            duration={500}
            className="bg-yellow-300 text-red-700 font-bold px-6 py-3 rounded-full shadow-lg cursor-pointer hover:bg-yellow-400 transition"
          >
            اطلب الآن
          </Link>
        </motion.div>
      </motion.div>

      {/* الصورة */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <img
          src="صورة اسلام صاحب لافا .jpg"
          className="w-[300px] sm:w-[400px] h-80 object-cover rounded-xl shadow-xl"
          alt="لافا برجر"
        />
      </motion.div>
    </section>
  );
}

export default Hero;

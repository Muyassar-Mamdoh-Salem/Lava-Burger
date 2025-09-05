import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Menu from "./sections/Menu";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans bg-orange-600 text-gray-900">
      <Navbar />
      <diV className="h-20"></diV>
      <Hero />
      <Menu />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

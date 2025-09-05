import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white text-center">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-red-600 mb-6">تواصل معنا</h2>
        <p className="text-lg mb-4">📍 العنوان:  ادفو كورنيش النيل بجوار كافيه الشمندورة امام (7)(7)بوابة </p>
        <p className="text-lg mb-4">📞 الهاتف: 01109092898</p>
        <p className="text-lg mb-4">💬 واتساب: 01098765432</p>
        <iframe
          className="mx-auto mt-6 w-full md:w-2/3 h-64 rounded-lg shadow-md"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3..."
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}

export default Contact;

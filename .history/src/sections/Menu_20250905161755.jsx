import React from "react";

const items = [
  { 
    name: "سموك تيستى", 
    price: "80ج", 
    img: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب سموك تيستى 🍔"
  },
  { 
    name: "تشيكن زنجر", 
    price: "70ج", 
    img: "https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب تشيكن زنجر 🍔"
  },
  { 
    name: "بطاطس شيدر هالبينو", 
    price: "50ج", 
    img: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب بطاطس شيدر هالبينو 🍟"
  },
  { 
    name: "برجر لافا", 
    price: "130ج", 
    img: "https://images.pexels.com/photos/1639563/pexels-photo-1639563.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب برجر لافا 🔥"
  },
  { 
    name: "سموك بيكون", 
    price: "90ج", 
    img: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب سموك بيكون 🥓"
  },
  { 
    name: "بطاطس تشيكن", 
    price: "60ج", 
    img: "https://images.pexels.com/photos/1639564/pexels-photo-1639564.jpeg",
    link: "https://wa.me/201234567890?text=عايز اطلب بطاطس تشيكن 🍟"
  },
];

function Menu() {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-red-600 mb-10">المنيو</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#fff5e6] p-6 rounded-2xl shadow-lg hover:scale-105 transition block"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-2xl font-semibold text-orange-600">{item.name}</h3>
              <p className="mt-2 text-lg font-bold text-red-700">{item.price}</p>
            </a>
          ))}

          <div className="md:col-span-3 mt-10 flex justify-center gap-6">
            <img src="منيو لافا برجر .jpg" width={400} alt="منيو لافا" />
            <img src="منيو بطاطس لافا .jpg" width={400} alt="منيو بطاطس" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Menu;

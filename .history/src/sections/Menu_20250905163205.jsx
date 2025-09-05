import React from "react";
import { motion } from "framer-motion";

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
    img: "https://scontent.fcai19-6.fna.fbcdn.net/v/t39.30808-6/472610556_1339542524146692_2781562928726460584_n.jpg",https://scontent.fcai19-6.fna.fbcdn.net/v/t39.30808-6/472610556_1339542524146692_2781562928726460584_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=zRe_u203zxYQ7kNvwGgBQp0&_nc_oc=AdlH39dNecQFvxKHbJEXlfrc6iJZZ0PnlcP6jFSK0So1S5nhe_TUG3gDDq84jZ1iO0I&_nc_zt=23&_nc_ht=scontent.fcai19-6.fna&_nc_gid=CZsnoJpKQZr45ww3wBxvqQ&oh=00_AfYKPFyJh1pwov2IU7TPyRAa65D7W9HWJnhiZmNPIlXE1A&oe=68C0AF22
    link: "https://wa.me/201234567890?text=عايز اطلب بطاطس تشيكن 🍟"
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 100, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

function Menu() {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-red-600 mb-10"
        >
          المنيو
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#fff5e6] p-6 rounded-2xl shadow-lg hover:scale-105 transition block"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-2xl font-semibold text-orange-600">{item.name}</h3>
              <p className="mt-2 text-lg font-bold text-red-700">{item.price}</p>
            </motion.a>
          ))}

          <motion.div 
            className="md:col-span-3 mt-10 flex justify-center gap-6"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src="منيو لافا برجر .jpg" width={400} alt="منيو لافا" className="hover:scale-105 transition" />
            <img src="منيو بطاطس لافا .jpg" width={400} alt="منيو بطاطس" className="hover:scale-105 transition"/>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Menu;

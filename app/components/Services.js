import React from "react";
import { serviceData, assets } from "../assets/assets";
import Image from "next/image";
import { useTheme } from "../ThemeContext";
export default function Services() {
  const { darkMode } = useTheme();

  return (
    <section id="services" className={`min-h-screen px-6 py-16 md:px-24 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      {/* Header */}
      <div className="text-center mb-12">
        <h4 className={`text-sm uppercase tracking-widest mb-2 font-outfit ${darkMode ? "text-white" : "text-black"}`}>
          What I Offer
        </h4>
        <h2 className={`text-3xl md:text-5xl font-bold mb-4 font-ovo ${darkMode ? "text-white" : "text-gray-800"}`}>
          My Services
        </h2>
        <p className={`max-w-2xl mx-auto font-ovo ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          I provide customized digital solutions designed to improve user experiences across websites, mobile apps, UI/UX design, and graphic design. My services focus on creating engaging, user-friendly, and visually appealing products tailored to your unique needs.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {serviceData.map((service, index) => (
          <div
            key={index}
            className={`aspect-square p-6 border rounded-xl backdrop-blur-md text-center flex flex-col items-center justify-center font-ovo hover:shadow-md transition duration-300
              ${darkMode ? "border-gray-600 bg-gray-800/10 text-white" : "border-gray-300 bg-white/10 text-black"}
            `}
          >
            <Image
              src={service.icon}
              alt={service.title}
              width={50}
              height={50}
              className="mb-4"
            />
            <h4 className={`text-xl font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-800"}`}>
              {service.title}
            </h4>
            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              {service.description}
            </p>
            <button className={`flex items-center my-3 text-sm gap-2 px-3 py-1 border rounded-full transition-all duration-300
              ${darkMode
                ? "border-white text-white hover:bg-white hover:text-black"
                : "border-black text-black hover:bg-black hover:text-white"
              }
            `}>
              Read More
              <Image
                src={assets.right_arrow}
                alt="Arrow"
                width={16}
                height={16}
              />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

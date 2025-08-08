"use client";
import { useTheme } from "../ThemeContext";
import React, { useState } from "react";
import { assets, infoList, toolsData } from "../assets/assets";
import Image from "next/image";
import "../globals.css";

export default function About() {
  const { darkMode } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="about" className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      <div className="w-[90%] mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="inline-block text-right">
            <h2 className={`text-3xl md:text-5xl font-bold my-2 ${darkMode ? "text-white" : "text-gray-800"}`}>
              About
            </h2>
            <div className={`h-1 rounded-full w-1/2 ml-auto ${darkMode ? "bg-white" : "bg-black"}`}></div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col md:flex-row items-center gap-10 justify-center">
          {/* Left: Image */}
          <div className="px-5 flex justify-center">
            <Image
              src={assets.user_image}
              alt="User Image"
              className="rounded-xl object-cover"
              width={300}
              height={500}
            />
          </div>

          {/* Right: Text and Cards */}
          <div className="w-full md:w-1/2 space-y-6 text-justify md:text-left">
            <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
              I’m a passionate Front-End Developer who loves building
              user-friendly websites using HTML, CSS, JavaScript, and React.js.
              My focus is on creating pixel-perfect, responsive, and accessible
              digital experiences.
            </p>

            {/* Tech Stack Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {infoList.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`p-4 rounded-2xl text-center border backdrop-blur-sm cursor-pointer transition-all duration-300 
                    hover:shadow-[6px_6px_0px_rgba(0,0,0,0.2)] 
                    ${darkMode ? "border-white/10 bg-white/10 text-white" : "border-black/10 bg-black/5 text-gray-800"}`}
                >
                  <Image
                    src={darkMode ? item.iconDark : item.icon}
                    alt={item.title}
                    width={30}
                    height={30}
                    className="mx-auto"
                  />
                  <h4 className={`font-bold mt-2 ${darkMode ? "text-white" : "text-gray-800"}`}>
                    {item.title}
                  </h4>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Tools I Use */}
            <div className="mt-8">
              <h3 className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>
                Tools I Use
              </h3>
              <ul className="flex flex-wrap justify-center md:justify-start gap-6 list-none">
                {toolsData.map((toolIcon, index) => (
                  <li
                    key={index}
                    className={`p-3 rounded-lg transition-colors duration-200 
                      ${darkMode ? "border border-gray-600 bg-gray-800/20" : "border border-gray-300 bg-white/20"}`}
                  >
                    <Image
                      src={toolIcon}
                      alt={`Tool ${index + 1}`}
                      width={40}
                      height={40}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

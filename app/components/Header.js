import React from "react";
import Image from "next/image";
import { assets } from "../assets/assets";
import "../globals.css";
import { useTheme } from "../ThemeContext";
export default function Header() {
  const { darkMode } = useTheme();
  return (
    <header id="header"
      className={`font-outfit flex flex-col items-center justify-center text-center pt-30 pb-10 px-4 sm:px-6 lg:px-8 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      {/* Profile Image */}
      <div className="rounded-full overflow-hidden w-40 h-40">
        <Image
          src={assets.profile_img}
          alt="Profile"
          width={160}
          height={160}
          className="object-cover w-full h-full"
        />
      </div>

      <h3 className="mt-2">Hi, I am Muhammad Awais 👋</h3>

      <p id="main-heading" className="text-2xl sm:text-5xl font-bold dark:text-gray-300 my-5 font-Outfit">
        Front-End Web Developer <br /> based in Pakistan
      </p>

      <p className="text-sm sm:text-base max-w-xl mt-4 font-ovo">
        I craft beautiful and responsive websites using modern front-end
        technologies like HTML, CSS, JavaScript, React.js and Next.js. Let’s
        build something amazing together!
      </p>

      {/* Buttons */}
      <div className="mt-6 flex gap-4 flex-wrap justify-center">
        <a
          href="#contact"
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition bg-black text-white border-white`}
        >
          Contact Me
          <Image
            src={darkMode ? assets.right_arrow_white : assets.right_arrow_white} // Replace if you have light version
            alt="arrow"
            width={16}
            height={16}
          />
        </a>

        <a
          href="/resume.pdf"
          download
          className={`flex bg-white text-black items-center gap-2 px-6 py-2 rounded-full font-semibold border transition ${
            darkMode
              ? "border-white hover:bg-white text-black hover:border-black"
              : "border-black text-black hover:bg-gray-300 hover:text-black"
          }`}
        >
          <span>My Resume</span>
          <Image
            src={
              darkMode ? assets.download_icon : assets.download_icon // Replace if you have light version
            } // Replace if you have both icons
            alt="Download Icon"
            width={16}
            height={16}
          />
        </a>
      </div>
    </header>
  );
}

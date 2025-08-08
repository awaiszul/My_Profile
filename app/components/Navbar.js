"use client";

import { useTheme } from "../ThemeContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { assets } from "../assets/assets";

const sectionLinks = {
  Home: "home",
  About: "about",
  Services: "services",
  Work: "work",
  Projects: "projects",
  Certificates: "certificates",
  "My Story": "story",
};

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollTo, setScrollTo] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollTo(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopMenuItems = [
    "Home",
    "About",
    "Services",
    "Work",
    "Projects",
    "Certificates",
    "My Story",
  ];
  const mobileMenuItems = [
    "Home",
    "About",
    "Services",
    "Work",
    "Projects",
    "Certificates",
    "My Story",
  ];

  return (
    <>
      {!darkMode && (
        <div className="fixed top-0 left-0 w-11/12 translate-y-[-80%] -z-10">
          <Image src={assets.header_bg_color} alt="Navbar Background" fill />
        </div>
      )}

      <nav
        className={`fixed top-0 w-full px-6 md:px-24 py-3 flex items-center justify-between transition-all duration-300 z-20 ${
          darkMode
            ? scrollTo
              ? "bg-gray-900 text-white shadow-none"
              : "bg-transparent text-white"
            : scrollTo
            ? "bg-gradient-to-b from-white/90 to-transparent text-black shadow-none"
            : "bg-transparent text-black"
        }`}
      >
        <Link href="/" className="flex items-center z-20">
          <Image
            src={assets.logo}
            alt="Logo"
            className="h-10 w-auto rounded-4xl"
            width={40}
            height={40}
          />
        </Link>

        <div
          className={`hidden md:flex gap-8 text-sm font-medium px-6 py-2 rounded-full z-20 transition-all duration-300 ${
            scrollTo
              ? "bg-transparent"
              : darkMode
              ? "text-white"
              : "backdrop-blur-md bg-white/70 text-black"
          }`}
        >
          {desktopMenuItems.map((item) =>
            item === "Projects" || item === "My Story" ? (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s/g, "-")}`} // convert "My Story" to "my-story"
                className="transition hover:text-orange-500"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  textShadow: "none",
                }}
              >
                {item}
              </Link>
            ) : (
              <a
                key={item}
                href={`/#${sectionLinks[item]}`}
                className="transition hover:text-orange-500"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  textShadow: "none",
                }}
              >
                {item}
              </a>
            )
          )}
        </div>

        <div className="flex items-center gap-4 z-20">
          <Link
            href="#contact"
            className={`hidden md:flex px-4 py-1 rounded-full font-semibold items-center gap-2 transition ${
              darkMode
                ? "border border-white hover:bg-white/10 text-white"
                : "border border-black hover:bg-gray-100 text-black"
            }`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Contact
            <Image
              src={!darkMode ? assets.arrow_icon : assets.arrow_icon_dark}
              alt="Arrow Icon"
              className="h-3 w-3"
            />
          </Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1 rounded-full hover:scale-110 transition"
            aria-label="Toggle Theme"
          >
            <Image
              src={darkMode ? assets.sun_icon : assets.moon_icon}
              alt="Toggle Theme"
              className="h-6 w-6"
            />
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            aria-label="Toggle Menu"
          >
            <Image
              src={darkMode ? assets.menu_white : assets.menu_black}
              alt="Mobile Menu"
              className="h-6 w-6"
            />
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className={`fixed top-0 right-0 w-3/4 h-full z-30 transition-transform duration-300 flex flex-col items-start gap-6 px-6 py-10 shadow-lg ${
            darkMode
              ? "bg-black text-white"
              : "bg-gradient-to-b from-white to-orange-50 text-black"
          }`}
        >
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 right-4"
            aria-label="Close Menu"
          >
            <Image
              src={darkMode ? assets.close_white : assets.close_black}
              alt="Close Menu"
              className="h-6 w-6"
            />
          </button>

          {mobileMenuItems.map((item) =>
            item === "Projects" || item === "My Story" ? (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s/g, "-")}`} // convert "My Story" to "my-story"
                className="transition hover:text-orange-500"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  textShadow: "none",
                }}
              >
                {item}
              </Link>
            ) : (
              <a
                key={item}
                href={`/#${sectionLinks[item]}`}
                className="transition hover:text-orange-500"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  textShadow: "none",
                }}
              >
                {item}
              </a>
            )
          )}

          <Link
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className={`mt-4 px-4 py-2 rounded-full font-sm flex items-center gap-2 transition ${
              darkMode
                ? "border border-white hover:bg-white/10 text-white"
                : "border border-black hover:bg-gray-100 text-black"
            }`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Contact
            <Image
              src={!darkMode ? assets.arrow_icon : assets.arrow_icon_dark}
              alt="Arrow Icon"
              className="h-3 w-3"
            />
          </Link>
        </div>
      )}
    </>
  );
}

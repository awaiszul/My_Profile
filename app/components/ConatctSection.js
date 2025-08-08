import React from "react";
import { assets } from "../assets/assets";
import Footer from "./Footer";
import Contact from "./Contact";
import { useTheme } from "../ThemeContext";
export default function ContactSection() {
  const { darkMode } = useTheme();

  return (
    <section id="contact"
      className={`relative px-4 py-10 md:px-16 bg-center bg-cover overflow-hidden ${
        darkMode ? "bg-grey-900" : ""
      }`}
    >
      {/* Background image layer - only show in light mode */}
      {!darkMode && (
        <div
          className="absolute inset-0 bg-center bg-cover opacity-60 z-0"
          style={{
            backgroundImage: `url(${assets.header_bg_color.src})`,
          }}
        ></div>
      )}

      {/* Content layer */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Top Heading */}
        <h2
          className={`text-sm uppercase tracking-wide mb-2 ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Connect With Me
        </h2>

        {/* Main Title */}
        <h1
          className={`text-4xl md:text-6xl font-bold mb-6 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Get in Touch
        </h1>

        {/* Paragraph */}
        <p
          className={`text-lg mb-12 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          I'd love to connect with you! Whether you have a question, want to
          collaborate, or just want to say hi — my inbox is always open.
        </p>

        {/* Contact Buttons */}
        <Contact darkMode = {darkMode} />
        <Footer darkMode={darkMode} />
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { useTheme } from "../ThemeContext";
import { workData, assets } from "../assets/assets";
import Image from "next/image";

export default function Work() {
  const { darkMode } = useTheme();
  return (
    <section
      id="work"
      className={`min-h-screen px-6 md:px-14 ${
        darkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h4
          className={`text-sm uppercase tracking-widest mb-2 font-outfit ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          My Latest Work
        </h4>
        <h2
          className={`text-3xl md:text-5xl font-bold mb-4 font-ovo ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          My Projects
        </h2>
        <p
          className={`max-w-2xl mx-auto font-ovo ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          I craft innovative and customized digital projects that focus on enhancing user experience across web, mobile, UI/UX, and graphic design platforms. Each project reflects my dedication to quality, creativity, and solving real-world problems with elegant digital solutions.
        </p>
      </div>

      {/* Work Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {workData.map((project, index) => (
          <div
            key={index}
            className="relative h-72 rounded-xl overflow-hidden shadow-md group"
            style={{
              backgroundImage: `url(${project.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Bottom Content Row */}
            <div className="absolute bottom-0 left-0 w-full z-10">
              {/* Background Overlay Only */}
              <div className="absolute inset-0 bg-black opacity-30 rounded-b-md"></div>

              {/* Content Overlaid */}
              <div className="relative z-10 flex justify-between items-start p-4 text-white">
                {/* Left Side: Title & Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm">{project.description}</p>
                </div>

                {/* Right Side: Icon */}
                <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full">
                  <Image
                    src={assets.send_icon}
                    alt="Arrow Icon"
                    width={20}
                    height={20}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      <Link
        href="/projects"
        className={`flex w-1/5 items-center my-3 mx-auto mt-15 text-lg gap-2 px-10 py-1 border rounded-full transition-all duration-300 cursor-pointer justify-center
        ${
          darkMode
            ? "border-white text-white hover:bg-white hover:text-black"
            : "border-black text-black hover:bg-black hover:text-white"
        }`}
      >
        Show More
        <Image src={assets.right_arrow} alt="Arrow" width={16} height={16} />
      </Link>
    </section>
  );
}

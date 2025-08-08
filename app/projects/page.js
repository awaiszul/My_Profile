"use client";
import React, { useState, useEffect } from "react";
import ProjectsSection from "../components/ProjectSection";
import Navbar from "../components/Navbar";
import Image from "next/image";
import { assets, projects } from "../assets/assets";
import ContactSection from "../components/ConatctSection";
import { useTheme } from "../ThemeContext";
import WhatsAppIcon from "../components/Whatsapp";
export default function Page() {
  const { darkMode } = useTheme();
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("");

  // Load dark mode from localStorage on first render
  

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesLevel = levelFilter ? project.level === levelFilter : true;
    return matchesSearch && matchesLevel;
  });

  return (
    <>
      <Navbar/>
      <WhatsAppIcon/>
      {!darkMode && (
        <div className="fixed top-0 left-0 w-full h-[70px] z-[-1]">
          <Image
            src={assets.header_bg_color}
            alt="Navbar Background"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
      )}

      <div
        className={`pt-20 min-h-screen transition-colors duration-300 
        ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
      >
        <div className="container mx-auto px-4 py-8">
          <h1
            className={`text-3xl font-bold text-center mb-6 
            ${darkMode ? "text-white" : "text-gray-900"}`}
          >
            Welcome to My Projects
          </h1>

          <p
            className={`text-center mb-12 max-w-3xl mx-auto 
            ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Over the past months, I’ve built a variety of projects ranging from
            basic HTML & CSS websites to advanced React.js applications. After
            completing these, I went on to create this very portfolio website
            using Next.js. By now, I’ve gained hands-on experience with almost
            every major frontend technology, allowing me to design and develop
            modern, responsive, and user-friendly interfaces.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`px-4 py-2 rounded-md border w-full md:w-1/3 
                ${
                  darkMode
                    ? "bg-gray-800 text-white border-gray-700"
                    : "bg-white text-black border-gray-300"
                }
                focus:outline-none focus:ring-2 focus:ring-gray-500`}
            />

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className={`px-4 py-2 rounded-md border w-full md:w-1/4
                ${
                  darkMode
                    ? "bg-gray-800 text-white border-gray-700"
                    : "bg-white text-black border-gray-300"
                }
                focus:outline-none focus:ring-2 focus:ring-gray-500`}
            >
              <option value="">All Levels</option>
              <option value="Basic">Basic (HTML & CSS)</option>
              <option value="Intermediate">
                Intermediate (HTML, CSS & JavaScript)
              </option>
              <option value="Advanced">
                Advanced (React.js & Tailwind CSS)
              </option>
            </select>
          </div>
        </div>

        <ProjectsSection projects={filteredProjects} />
        <ContactSection darkMode={darkMode} />
      </div>
    </>
  );
}

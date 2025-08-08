"use client";
import React from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export const ProjectCard = ({
  title,
  description,
  image,
  liveLink,
  techStack,
  level,
  darkMode,
}) => {
  return (
    <div
      className={`w-[280px] bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-900 dark:border-gray-700 transition-shadow duration-300 flex flex-col hover:shadow-lg`}
    >
      {/* Image */}
      <Image
        className="rounded-t-lg object-cover object-top"
        src={image}
        alt={title}
        width={280}
        height={180}
        priority
      />

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <h5 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>

        {/* Description */}
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3 mt-1">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-2">
          {techStack?.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs font-medium bg-gray-200 rounded dark:bg-gray-800 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Level */}
        <p
          className={`text-xs font-medium mt-2 ${
            level === "Advanced"
              ? "text-red-500 dark:text-red-400"
              : "text-green-500 dark:text-green-400"
          }`}
        >
          {level}
        </p>

        {/* Button with arrow */}
        <div className="mt-auto pt-4">
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-300
              ${
                darkMode
                  ? "border-white text-white hover:bg-white hover:text-black"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
          >
            Live Preview <FaArrowRight />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

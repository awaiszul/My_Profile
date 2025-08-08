"use client";
import React from "react";
import ProjectCard from "./ProjectCard";

const ProjectsSection = ({ projects }) => {
  return (
    <div className="px-6 lg:px-30 py-10">
      <div
        id="projects"
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center"
      >
        {projects.length > 0 ? (
          projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              liveLink={project.liveLink}
              techStack={project.techStack}
              level={project.level}
            />
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No projects found for your filter.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProjectsSection;

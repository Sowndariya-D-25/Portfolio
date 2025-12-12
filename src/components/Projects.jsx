import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCode } from "react-icons/fi";
import Java_Project from "../assets/Java_Project.png"
import Kone from "../assets/Kone.png"
import TravelX from "../assets/TravelX.png"
import Debate from "../assets/Debate.png"

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Online Banking",
      description:
        "A Java-based console application that simulates core banking operations such as account creation, login, balance check, deposit, withdrawal, and fund transfer.",
      tags: ["Java", "Collections", "Java I/O", "Basic Exception Handling"],
      image:
        Java_Project,
    },
    {
      id: 2,
      title: "Kone Elevate",
      description:
        "Developed a KONE Command Center prototype to provide real-time elevator system monitoring, predictive insights, and crisis simulation for smart building management.",
      tags: ["HTML", "CSS", "JavaScript", "Chart.js"],
      image:
        Kone,
    },
    {
      id: 3,
      title: "TravelX",
      description:
        "TravelX is a responsive travel website where users can explore destinations, browse travel packages, and interact with dynamic content for a seamless booking experience",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image:
        TravelX,
    },
    {
      id: 4,
      title: "Opponix",
      description:
        "A debate learning platform website that helps users learn debate skills, practice arguments, and participate in interactive exercises to enhance public speaking and critical thinking.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image:
        Debate,
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-teal-600 dark:bg-teal-500 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A collection of my recent work showcasing problem-solving skills, 
            technical expertise, and attention to detail.
          </p>
        </motion.div>

        {/* ⭐ 4 Projects in Single Row (NO FILTERS) ⭐ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700 w-full"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <FiCode
                    className="text-teal-600 dark:text-teal-400"
                    size={24}
                  />
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {project.description}
                </p>

                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <FiGithub /> Code
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-12 border-t border-gray-200 dark:border-gray-800"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
            Interested in seeing more of my work or collaborating on a project?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Let's Build Something Amazing <FiExternalLink />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

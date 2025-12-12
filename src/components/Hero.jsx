import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiChevronDown } from "react-icons/fi";

const Hero = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    projectsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto w-full">
        <div className="space-y-8">
          {/* Simple greeting */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-teal-600 dark:text-teal-400 font-medium mb-2">
                Hello, I'm
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white">
                Sowndariya D
                <span className="text-teal-600 dark:text-teal-400">.</span>
              </h1>
            </motion.div>

            {/* Simple description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed"
            >
              A passionate Web Developer. I specialize in HTML, CSS, JavaScript, and React, with skills in Frontend Development, Java, and Responsive Web Design & Interactive Web Apps.
            </motion.p>
          </div>

          {/* Simple buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#contact"
              className="px-8 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              Get in Touch
            </a>
            <a
              href="/Sowndariya_Resume (2) (1).pdf"
              download="Sowndariya_Resume (2) (1).pdf"
              className="px-8 py-3 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-medium hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
            >
              <FiDownload />
              Resume
            </a>
          </motion.div>

          {/* Simple scroll indicator */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={scrollToProjects}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-500 dark:text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            aria-label="Scroll to projects"
          >
            <span className="text-sm mb-2">Explore my work</span>
            <FiChevronDown className="animate-bounce" size={24} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
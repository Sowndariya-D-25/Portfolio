import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Java",
    "SQL",
    "Git & GitHub",
  ];

  return (
    <section id="about" className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-teal-600 dark:bg-teal-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Crafting Interactive Web Experiences
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Hi, I’m Sowndariya D, a student and passionate Web Developer specializing in HTML, CSS, JavaScript, and React. I focus on creating clean, responsive, and user-friendly web applications that provide a great user experience.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              I enjoy building interactive websites, solving challenging problems, and continuously learning new technologies to enhance my skills. Beyond coding, I also enjoy listening to songs, which inspires creativity in my work.
            </p>
            
            <div className="pt-4">
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                What drives me:
              </h4>
              <ul className="space-y-2">
                {[
                  "Solving problems with elegant and efficient solutions.",
                  "Continuous learning and mastering new web technologies.",
                  "Creating responsive and interactive user experiences.",
                  "Writing clean, scalable, and maintainable code.",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-teal-600 dark:text-teal-400 mr-2">▸</span>
                    <span className="text-gray-600 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
                Technical Skills
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-500 transition-colors"
                  >
                    <span className="text-gray-800 dark:text-gray-200 font-medium">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience/Education */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                Experience & Education
              </h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-medium text-gray-800 dark:text-gray-100">
                    Computer Science and Engineering
                  </h5>
                  <p className="text-teal-600 dark:text-teal-400 text-sm">2024 - Present</p>
                </div>
                <div>
                  <h5 className="font-medium text-gray-800 dark:text-gray-100">
                    12th standard
                  </h5>
                  <p className="text-teal-600 dark:text-teal-400 text-sm">2023 - 2024</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-800"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting projects, 
            or potential collaborations.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
          >
            Let's Work Together
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
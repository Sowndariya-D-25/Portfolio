import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaJs, FaGitAlt, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const Skills = () => {
  const technicalSkills = [
    { name: "HTML", icon: <FaHtml5 />, level: 95 },
    { name: "CSS", icon: <FaCss3Alt />, level: 95 },
    { name: "JavaScript", icon: <FaJs />, level: 95 },
    { name: "React", icon: <FaReact />, level: 95 },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
    { name: "Git & GitHub", icon: <FaGitAlt />, level: 95 },
  ];

  const softSkills = [
    "Communication",
    "Teamwork",
    "Problem Solving",
    "Time Management",
    "Continuous Learning",
  ];

  const programmingSkills = ["Java", "C", "Python", "SQL", "C++ Basics"];

  const renderSkillBars = (skills) =>
    skills.map((skill, index) => (
      <div key={skill.name} className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-teal-600 dark:text-teal-400 text-xl">{skill.icon}</div>
            <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
          </div>
          <span className="text-sm font-semibold text-teal-600 dark:text-teal-400">
            {skill.level}%
          </span>
        </div>
        <div className="h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"
          />
        </div>
      </div>
    ));

  return (
    <section id="skills" className="py-20 px-6 md:px-12 lg:px-20 bg-white dark:bg-gray-900">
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
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-teal-600 dark:bg-teal-500 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-300 mt-6 max-w-2xl mx-auto">
            My technical, programming, and soft skills.
          </p>
        </motion.div>

        {/* Skills Side by Side */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Technical Skills</h3>
            {renderSkillBars(technicalSkills)}
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Soft Skills</h3>
            <div className="flex flex-col gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 rounded-lg font-medium hover:bg-teal-100 dark:hover:bg-teal-900/30 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Programming Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Programming Skills</h3>
            <div className="flex flex-col gap-3">
              {programmingSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 rounded-lg font-medium hover:bg-teal-100 dark:hover:bg-teal-900/30 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

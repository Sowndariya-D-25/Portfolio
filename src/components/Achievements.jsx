import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiAward,
  FiCalendar,
  FiTarget,
  FiStar,
  FiBriefcase,
} from "react-icons/fi";

const Achievements = () => {
  const [active, setActive] = useState("All");

  // UPDATED Achievements Data — now 6 cards
  const achievements = [
    {
      id: 1,
      title: "Kone Elevate 2025",
      issuer: "KONE Elevator India Pvt. Ltd. in partnership with Easwari Engineering College.",
      date: "2025",
      description:
        "I participated in this hackathon under the 3rd category and presented our prototype to the evaluators.",
      icon: <FiAward />,
      category: "Hackathon",
    },
    {
      id: 2,
      title: "IDL Debate Hackathon 2025",
      issuer: "Unstop",
      date: "2025",
      description:
        "I Participated in this hackathon under the Track A and created debate learning platform with the name Opponix.",
      icon: <FiTarget />,
      category: "Hackathon",
    },
    {
      id: 3,
      title: "Web Development Internship",
      issuer: "Mitbots",
      date: "2025",
      description:
        "I have successfully completed a Web Development internship at Mitbots, gaining hands-on experience in building dynamic and responsive web applications.",
      icon: <FiBriefcase />,
      category: "Internship",
    },

    // ⭐ New 6th Card Added Here
    {
      id: 6,
      title: "AI for Sustainability Virtual Internship",
      issuer: "1M1B in partnership with IBM SkillsBuild and AICTE",
      date: "2025",
      description:
        "I am currently pursuing the AI for Sustainability Virtual Internship, gaining practical experience in applying AI solutions to promote sustainable practices.",
      icon: <FiBriefcase />,
      category: "Internship",
    },

    {
      id: 4,
      title: "NPTEL Courses",
      issuer: "NPTEL",
      date: "2025",
      description:
        "I have successfully completed two NPTEL courses: Problem Solving through Programming in C and Privacy and Security in Online Social Media with Elite.",
      icon: <FiStar />,
      category: "Courses",
    },
    {
      id: 5,
      title: "Cisco Networking Courses",
      issuer: "Cisco Networking Academy",
      date: "2025",
      description:
        "I have completed four Cisco courses: Python Essentials 1, Networking Basics, Introduction to Data Science, and Introduction to Cybersecurity.",
      icon: <FiCalendar />,
      category: "Courses",
    },
  ];

  const filterTabs = ["All", "Hackathon", "Internship", "Courses"];

  const filtered =
    active === "All"
      ? achievements
      : achievements.filter((item) => item.category === active);

  return (
    <section
      id="achievements"
      className="py-20 px-6 md:px-12 lg:px-20 bg-white dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <FiAward className="text-4xl text-teal-600 dark:text-teal-400" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Achievements
            </h2>
          </div>
          <div className="w-20 h-1 bg-teal-600 dark:bg-teal-400 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Highlights of my journey — hackathons, internships, certifications,
            and academic achievements that shaped my growth.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-6 py-2 rounded-lg font-medium transition-all border 
                ${
                  active === tab
                    ? "bg-teal-600 text-white border-teal-600"
                    : "text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:text-teal-600 hover:border-teal-600"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border 
              border-gray-200 dark:border-gray-700 hover:border-teal-500 
              dark:hover:border-teal-500 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top Section */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400 group-hover:scale-110 transition">
                  {achievement.icon}
                </div>

                <span className="text-xs font-medium px-3 py-1 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 rounded-full">
                  {achievement.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">
                {achievement.title}
              </h3>

              {/* Issuer */}
              <div className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                <span className="font-medium">Issued by:</span>{" "}
                {achievement.issuer}
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {achievement.description}
              </p>

              {/* Badge */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  {achievement.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

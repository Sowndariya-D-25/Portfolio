import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiExternalLink, FiAward } from "react-icons/fi";

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "Hackathon Certificates",
      issuer: "Unstop",
      date: "2025",
      skills: ["Web Development", "Prototype", "Programming"],
    },
    {
      id: 2,
      title: "NPTEL Certificates",
      issuer: "NPTEL",
      date: "2025",
      skills: ["Problem Solving through Programming in C", "Privacy and Security in Online Social Media"],
    },
    {
      id: 3,
      title: "MongoDB Certificates",
      issuer: "MongoDB",
      date: "2025",
      skills: ["MongoDB Basics for Students"],
    },
    {
      id: 4,
      title: "Internship Certificates",
      issuer: "Mitbots and 1m1b in partnership with IBM SkillsBuid and AICTE",
      date: "2025",
      skills: ["Web Development", "AI and Sustainability"],
    },
    {
      id: 5,
      title: "Cisco Certificates",
      issuer: "Cisco Networking Academy",
      date: "2025",
      skills: ["Python Essentials 1", "Networking Basics", "Data Science", "Cybersecurity"],
    },
    {
      id: 6,
      title: "Infosys Certificates",
      issuer: "Infosys Springboard",
      date: "2025",
      skills: ["Java Programming Fundamentals", "Core Java Programming Revisited"],
    },
  ];

  return (
    <section id="certificates" className="py-20 px-6 md:px-12 lg:px-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <FiAward className="text-4xl text-teal-600 dark:text-teal-400" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Certifications
            </h2>
          </div>
          <div className="w-20 h-1 bg-teal-600 dark:bg-teal-500 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Recognized credentials validating my expertise and commitment to 
            continuous learning in modern technologies.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg"
            >
              {/* Certificate Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                    <FiAward className="text-teal-600 dark:text-teal-400 text-xl" />
                  </div>
                  <span className="text-sm font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/20 px-3 py-1 rounded-full">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {cert.title}
                </h3>
                
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                  <span className="font-medium">{cert.issuer}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-full border border-gray-300 dark:border-gray-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium"
                >
                  <FiExternalLink /> Verify
                </a>
                <a
                  href={cert.pdf}
                  download={`${cert.title}_Certificate.pdf`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  <FiDownload /> PDF
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl p-8 border border-teal-200 dark:border-teal-800/50"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700 dark:text-teal-300 mb-2">
                15+
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Total Certifications
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700 dark:text-teal-300 mb-2">
                98%
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Completion Rate
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700 dark:text-teal-300 mb-2">
                4.8/5
              </div>
              <div className="text-gray-700 dark:text-gray-300">
                Average Rating
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-gray-200 dark:border-gray-800"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
            Always learning and expanding my skill set to stay current with 
            industry trends and best practices.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              Let's Discuss Skills
            </a>
            <a
              href="/all-certificates.pdf"
              download="Sowndariya_Certificates"
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-medium hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
            >
              <FiDownload /> Download All
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
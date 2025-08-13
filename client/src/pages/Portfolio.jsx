// src/pages/Portfolio.jsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import projectsData from '../data/projects.json';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    setProjects(projectsData);
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.tech.includes(activeFilter));

  const allTags = ['All', ...new Set(projects.flatMap((p) => p.tech))];

  return (
    <section className="min-h-screen bg-gray-100 py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-gray-800 mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Work
        </motion.h1>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Here are a few of the recent projects we’ve built for clients around the world.
        </p>

        {/* 🔍 Filter Tags */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {allTags.map((tag, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-1 rounded-full font-medium transition ${
                activeFilter === tag
                  ? 'bg-blue-700 text-white'
                  : 'bg-white border border-blue-300 text-blue-700 hover:bg-blue-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* 🧱 Portfolio Grid */}
        <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 text-left">
                <h3 className="text-2xl font-semibold text-blue-700 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition"
                >
                  View Project
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

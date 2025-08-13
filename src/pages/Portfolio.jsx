import { motion } from "framer-motion";

const projects = [
  {
    name: "Project One",
    description: "E-commerce website for fashion retailer.",
    image: "https://via.placeholder.com/400x250?text=E-commerce+Site",
  },
  {
    name: "Project Two",
    description: "Corporate branding & web presence for a tech company.",
    image: "https://via.placeholder.com/400x250?text=Corporate+Branding",
  },
  {
    name: "Project Three",
    description: "SEO & marketing campaign for local business.",
    image: "https://via.placeholder.com/400x250?text=SEO+Campaign",
  },
];

const Portfolio = () => {
  return (
    <section
      className="min-h-screen bg-white dark:bg-gray-900
      py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 dark:text-white mb-10">
          Our Portfolio
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition
                         transform hover:-translate-y-1 duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                  {project.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Portfolio;

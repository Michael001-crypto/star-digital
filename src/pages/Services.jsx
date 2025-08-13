import { motion } from "framer-motion";
import { Code, Palette, Search } from "lucide-react"; // Icons

const services = [
  {
    title: "Web Design",
    description: "Beautiful, responsive websites that engage and convert.",
    icon: <Palette className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  },
  {
    title: "Branding",
    description: "Creative branding strategies to make your business stand out.",
    icon: <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  },
  {
    title: "SEO Optimization",
    description: "Boost your search ranking and reach more customers.",
    icon: <Search className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
};

export default function Services() {
  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-blue-50 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
      py-16 sm:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500"
    >
      {/* Header */}
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold 
          text-gray-800 dark:text-white mb-4"
        >
          Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-500 text-transparent bg-clip-text">
            Services
          </span>
        </h2>
        <p
          className="text-gray-600 dark:text-gray-300 
          text-base sm:text-lg md:text-xl max-w-2xl mx-auto"
        >
          We offer a wide range of digital services to help your business grow online.
        </p>
      </motion.div>

      {/* Service Cards */}
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 8px 30px rgba(0,0,0,0.15)",
            }}
            className="bg-white dark:bg-gray-800 
            p-6 rounded-2xl shadow-md text-center 
            transition-all duration-300"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-full">
                {service.icon}
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-blue-600 dark:text-blue-400">
              {service.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

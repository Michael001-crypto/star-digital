// src/pages/Services.jsx
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Website Design',
    icon: '🌐',
    description:
      'Modern, responsive, and user-friendly websites tailored to your brand and audience.',
  },
  {
    title: 'Web Development',
    icon: '💻',
    description:
      'Robust and scalable development using React, Node.js, and modern web technologies.',
  },
  {
    title: 'SEO Optimization',
    icon: '🚀',
    description:
      'Improve your visibility on search engines and drive more organic traffic to your site.',
  },
  {
    title: 'Brand Identity',
    icon: '🎨',
    description:
      'Logos, colors, and style guides that ensure your brand stands out and stays consistent.',
  },
  {
    title: 'E-Commerce Solutions',
    icon: '🛒',
    description:
      'Sell your products online with secure, fast, and visually appealing e-commerce platforms.',
  },
  {
    title: 'Maintenance & Support',
    icon: '🛠️',
    description:
      'Ongoing support, updates, and maintenance to keep your site running smoothly.',
  },
];

const Services = () => {
  return (
    <section className="min-h-screen bg-white py-24 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-blue-700 mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h1>
        <p className="text-lg text-gray-600 mb-16 max-w-2xl mx-auto">
          Star Digital offers a wide range of creative and technical services to help your business shine online.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow hover:shadow-lg transition duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-blue-700 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

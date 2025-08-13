// src/pages/About.jsx
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="min-h-screen bg-gray-50 text-gray-800 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-center text-blue-700 mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Star Digital 💫
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-center text-gray-600 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          We're a creative digital agency dedicated to helping brands shine online. From startups to established businesses, we deliver modern, high-impact websites that convert.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Mission */}
          <motion.div
            className="bg-white p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">🚀 Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              Our mission is simple — build digital solutions that inspire trust, improve user experience, and help businesses grow. We blend creativity with performance.
            </p>
          </motion.div>

          {/* Right: Vision */}
          <motion.div
            className="bg-white p-6 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">🎯 Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              We envision a digital world where every business — no matter how small — has a powerful online presence that tells their story and drives results.
            </p>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Michael Obunezi',
                role: 'Founder & Lead Developer',
                image: 'https://source.unsplash.com/random/200x200?man,tech',
              },
              {
                name: 'Alice Jonson',
                role: 'UI/UX Designer',
                image: 'https://source.unsplash.com/random/200x200?woman,design',
              },
              {
                name: 'James Smith',
                role: 'Backend Engineer',
                image: 'https://source.unsplash.com/random/200x200?developer,code',
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

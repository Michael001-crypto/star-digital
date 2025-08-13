import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react"; // Icon

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8, ease: "easeOut" } },
});

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-gray-100 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
      py-16 sm:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500"
    >
      <motion.div
        className="max-w-2xl mx-auto bg-white dark:bg-gray-800 
        p-6 sm:p-10 rounded-xl shadow-lg transition-colors duration-500"
        variants={fadeIn(0.1)}
        initial="hidden"
        animate="visible"
      >
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-center 
          text-gray-800 dark:text-white mb-6"
        >
          Contact <span className="text-blue-600 dark:text-blue-400">Us</span>
        </h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 
              bg-white dark:bg-gray-900 
              text-gray-900 dark:text-white
              rounded-lg focus:outline-none focus:ring-2 
              focus:ring-blue-500 transition-colors duration-300"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 
              bg-white dark:bg-gray-900 
              text-gray-900 dark:text-white
              rounded-lg focus:outline-none focus:ring-2 
              focus:ring-blue-500 transition-colors duration-300"
              required
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 
              bg-white dark:bg-gray-900 
              text-gray-900 dark:text-white
              rounded-lg focus:outline-none focus:ring-2 
              focus:ring-blue-500 transition-colors duration-300"
              rows="5"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 dark:bg-blue-500 
              text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 
              transition flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" /> Send Message
            </button>
          </form>
        ) : (
          <motion.div
            className="text-center text-green-600 dark:text-green-400 font-semibold"
            variants={fadeIn(0.3)}
            initial="hidden"
            animate="visible"
          >
            Thank you for your message! We'll be in touch.
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default Contact;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 sm:px-6">
      <motion.div
        className="bg-white p-8 sm:p-10 rounded-xl shadow-lg text-center max-w-md w-full"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h2
          className="text-3xl font-bold text-gray-800 mb-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Thank You!
        </motion.h2>
        
        <motion.p
          className="text-gray-600 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          We appreciate your interest. We’ll get back to you shortly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:shadow-md hover:bg-blue-700 transition duration-300"
          >
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ThankYou;

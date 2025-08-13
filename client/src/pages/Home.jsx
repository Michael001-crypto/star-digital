// src/pages/Home.jsx
import { motion } from "framer-motion";
import heroImg from "../assets/hero-image.png";
import brand1 from "../assets/brands/google.png";
import brand2 from "../assets/brands/shopify.png";
import brand3 from "../assets/brands/adobe.png";
import brand4 from "../assets/brands/amazon.png";

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8 } },
});

const Home = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-100 px-6 py-20">
      {/* HERO */}
      <motion.div
        className="max-w-6xl mx-auto text-center"
        variants={fadeIn(0.1)}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4">
          Elevate Your Business with{" "}
          <span className="text-blue-600">Star Digital </span> 💫
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
          We design beautiful websites and branding that make your business shine online.
        </p>
        <img
          src={heroImg}
          alt="Hero"
          className="mx-auto mt-10 w-full max-w-lg drop-shadow-xl"
        />
      </motion.div>

      {/* BRAND LOGOS */}
      <motion.div
        className="mt-20 bg-white py-8 px-4 rounded-xl shadow-lg"
        variants={fadeIn(0.3)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-xl font-semibold text-gray-700 text-center mb-6">
          Trusted by leading brands
        </h2>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <img src={brand1} alt="Google" className="h-10 object-contain" />
          <img src={brand2} alt="Shopify" className="h-10 object-contain" />
          <img src={brand3} alt="Adobe" className="h-10 object-contain" />
          <img src={brand4} alt="Amazon" className="h-10 object-contain" />
        </div>
      </motion.div>

      {/* Add other sections (Services, Testimonials, Portfolio) here and animate them similarly */}
    </section>
  );
};

export default Home;

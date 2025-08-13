import { motion } from "framer-motion";
import { FaLaptopCode, FaPalette, FaBullhorn } from "react-icons/fa"; // New icons
import brand1 from "../assets/brands/google.png";
import brand2 from "../assets/brands/shopify.png";
import brand3 from "../assets/brands/adobe.png";
import brand4 from "../assets/brands/amazon.png";
import heroImg from "../assets/brands/hero-image.png";
import testimonialImg from "../assets/testimonials/customer.jpg";
import ctaImage from "../assets/cta/cta-image.png";

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

export default function Home() {
  return (
    <section className="min-h-screen transition-colors duration-500 bg-gradient-to-b from-white via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      
      {/* Hero Section */}
      <motion.div
        className="max-w-6xl mx-auto text-center"
        variants={fadeIn(0.1)}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight mb-4 text-gray-900 dark:text-white">
          Elevate Your Business with{" "}
          <span className="text-blue-600 drop-shadow-sm">Star Digital</span>
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-2">
          We design beautiful, fully responsive websites and brand identities
          that help your business stand out and grow online.
        </p>
        <motion.img
          src={heroImg}
          alt="Creative digital solutions at Star Digital"
          className="mx-auto mt-10 w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl rounded-xl shadow-lg object-contain"
          variants={fadeIn(0.2)}
          loading="lazy"
        />
      </motion.div>
      
      {/* Features Section */}
      <motion.div
        className="mt-20 max-w-5xl mx-auto"
        variants={fadeIn(0.3)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <FaLaptopCode className="text-blue-500 w-16 h-16 mx-auto mb-4" />, title: "Web Design", desc: "Modern, responsive websites that convert" },
            { icon: <FaPalette className="text-pink-500 w-16 h-16 mx-auto mb-4" />, title: "Branding", desc: "Memorable brand identities that stand out" },
            { icon: <FaBullhorn className="text-green-500 w-16 h-16 mx-auto mb-4" />, title: "Digital Marketing", desc: "Strategies that drive growth and engagement" }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {feature.icon}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* Brand Logos */}
      <motion.div
        className="mt-16 sm:mt-20 bg-white dark:bg-gray-800 py-8 px-4 sm:px-8 rounded-xl shadow-lg max-w-5xl mx-auto"
        variants={fadeIn(0.4)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-200 text-center mb-6">
          Trusted by leading brands
        </h2>
        <div className="flex items-center justify-center gap-6 sm:gap-8 flex-wrap">
          {[brand1, brand2, brand3, brand4].map((logo, i) => (
            <motion.img
              key={i}
              src={logo}
              alt={`Brand ${i + 1}`}
              className="h-8 sm:h-10 object-contain grayscale hover:grayscale-0 transition duration-300"
              loading="lazy"
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </motion.div>
      
      {/* Testimonial Section */}
      <motion.div
        className="mt-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8 max-w-4xl mx-auto"
        variants={fadeIn(0.5)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={testimonialImg}
            alt="Customer testimonial"
            className="w-24 h-24 rounded-full object-cover"
            loading="lazy"
          />
          <div>
            <p className="text-gray-700 dark:text-gray-300 italic mb-4">
              "Star Digital transformed our online presence completely. Our new website has increased conversions by 40% in just two months!"
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">Michael Obunezi</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm">CEO, TechStart Inc.</p>
          </div>
        </div>
      </motion.div>
      
      {/* CTA Section */}
      <motion.div
        className="mt-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-8 max-w-4xl mx-auto text-white"
        variants={fadeIn(0.6)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to grow your business?</h2>
            <p className="mb-6">Get in touch with our team today for a free consultation.</p>
            <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300">
              Get Started
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src={ctaImage}
              alt="Contact us"
              className="w-full max-w-xs object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

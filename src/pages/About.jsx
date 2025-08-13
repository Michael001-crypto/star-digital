import { motion } from "framer-motion";
import aboutImg from "../assets/about/about-team.png";

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.8, ease: "easeOut" } },
});

const About = () => {
  return (
    <section
      className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-gray-100 
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
      py-12 px-3 sm:py-20 sm:px-6 lg:px-8 transition-colors duration-500"
    >
      {/* Title & Description */}
      <motion.div
        className="max-w-5xl mx-auto text-center"
        variants={fadeIn(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2
          className="text-2xl sm:text-4xl md:text-5xl font-extrabold 
          text-gray-800 dark:text-white mb-3 sm:mb-4 leading-snug"
        >
          About <span className="text-blue-600 dark:text-blue-400">Star Digital</span>
        </h2>
        <p
          className="text-gray-600 dark:text-gray-300 text-sm sm:text-lg md:text-xl 
          leading-relaxed max-w-3xl mx-auto px-2"
        >
          {/* TODO: Replace this with your unique company story */}
          At Star Digital, we are passionate about crafting stunning websites and impactful digital solutions.
          Our expert team of designers, developers, and strategists work together to help businesses grow
          and thrive in the digital world.
        </p>
      </motion.div>

      {/* Image */}
      <motion.div
        className="mt-8 sm:mt-10 flex justify-center"
        variants={fadeIn(0.3)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img
          src={aboutImg}
          alt="Our Team"
          loading="lazy"
          className="w-full max-w-[90%] sm:max-w-md md:max-w-lg rounded-xl 
            shadow-lg object-cover border border-gray-200 dark:border-gray-700"
        />
      </motion.div>
    </section>
  );
};

export default About;

import { motion } from "framer-motion";

const pricingPlans = [
  { name: "Starter", price: "$199", features: ["Basic Website", "1 Month Support"], popular: false },
  { name: "Business", price: "$499", features: ["Full Website", "SEO Optimization", "3 Months Support"], popular: true },
  { name: "Enterprise", price: "$999", features: ["Custom Design", "Marketing Suite", "1 Year Support"], popular: false },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
};

export default function Pricing() {
  return (
    <section
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
      py-16 px-6 transition-colors duration-500"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-4">
          Pricing Plans
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-300 mb-12">
          Choose a package that fits your needs and budget.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05 }}
              className={`p-8 rounded-lg shadow-lg transition relative
                ${plan.popular
                  ? "bg-white dark:bg-gray-800 border-2 border-blue-500"
                  : "bg-gray-50 dark:bg-gray-800"
                }`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                {plan.name}
              </h3>
              <p className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                {plan.price}
              </p>
              <ul className="text-gray-600 dark:text-gray-300 space-y-2 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-green-500 dark:text-green-400 mr-2">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

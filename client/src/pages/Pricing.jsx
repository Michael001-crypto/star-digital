import { motion } from "framer-motion";

const plans = [
  {
    title: "Basic",
    price: "₦50,000",
    features: ["1 Page Website", "Basic Design", "Mobile Responsive", "Delivery: 3 days"],
    highlighted: false,
  },
  {
    title: "Pro",
    price: "₦100,000",
    features: ["Up to 5 Pages", "Modern UI/UX", "Contact Form", "Delivery: 5 days"],
    highlighted: true,
  },
  {
    title: "Ultimate",
    price: "₦200,000",
    features: ["10+ Pages", "Custom Animations", "Full Backend Setup", "Delivery: 7+ days"],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Pricing Plans 💰
        </motion.h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-12">
          Transparent and affordable pricing tailored to fit your business needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`rounded-xl p-8 shadow-lg border transition-transform ${
                plan.highlighted
                  ? "bg-blue-50 border-blue-500 scale-105"
                  : "bg-white border-gray-200"
              }`}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.title}</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-4">{plan.price}</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                {plan.features.map((feat, i) => (
                  <li key={i}>✅ {feat}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className={`inline-block px-5 py-2 rounded-full text-white font-semibold transition ${
                  plan.highlighted ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-600 hover:bg-gray-700"
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

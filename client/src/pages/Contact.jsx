import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError("Something went wrong. Try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Try again later.");
    }
  };

  return (
    <section className="min-h-screen py-24 px-6 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact Us 📬
        </motion.h2>
        <p className="text-gray-600 mb-10">We’d love to hear from you. Fill the form below and we’ll get back ASAP.</p>

        {submitted ? (
          <div className="text-green-600 text-xl font-semibold">Thank you! Your message has been sent ✅</div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 text-left">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-3 px-6 rounded font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        )}

        {error && <p className="text-red-600 mt-4">{error}</p>}
      </div>
    </section>
  );
};

export default Contact;

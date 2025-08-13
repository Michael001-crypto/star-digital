import { motion } from "framer-motion";
import blogPosts from "../data/blogPosts.json";

const Blog = () => {
  return (
    <section className="min-h-screen px-6 py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Blog & Articles 📝
        </motion.h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          Helpful tips, news, and stories from the world of websites and digital marketing.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-blue-500 mb-2">{new Date(post.date).toDateString()}</p>
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
              <a href={post.link} className="text-blue-600 hover:underline text-sm font-semibold">
                Read More →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

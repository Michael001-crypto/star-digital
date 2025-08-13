import { motion } from "framer-motion";

const posts = [
  {
    title: "Top 10 Design Tools for 2025",
    excerpt: "Discover the hottest tools transforming design workflows this year.",
    date: "Aug 10, 2025",
    image: "https://source.unsplash.com/600x400/?design,workspace",
  },
  {
    title: "Mastering Digital Marketing",
    excerpt: "Proven strategies to boost your brand online.",
    date: "Aug 5, 2025",
    image: "https://source.unsplash.com/600x400/?marketing,online",
  },
  {
    title: "AI in Creative Work",
    excerpt: "How artificial intelligence is shaping design and creativity.",
    date: "Jul 28, 2025",
    image: "https://source.unsplash.com/600x400/?artificial,intelligence",
  },
];

export default function Blog() {
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <motion.div
        className="max-w-4xl mx-auto text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white">
          Our Blog
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-4 text-base sm:text-lg">
          Insights, tips, and stories about design, technology, and digital marketing from our team.
        </p>
      </motion.div>

      {/* Blog Grid */}
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <motion.div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
          >
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <p className="text-sm text-gray-500 dark:text-gray-400">{post.date}</p>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mt-2">
                {post.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">{post.excerpt}</p>
              <button className="mt-4 text-indigo-600 dark:text-indigo-400 hover:underline">
                Read More →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

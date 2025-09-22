import { motion } from "framer-motion";

const newsItems = [
  {
    title: "Craft Connect: Transforming the Future of Home Services!",
    excerpt: "Discover how we're revolutionizing the way homeowners connect with professionals.",
    link: "#",
  },
  {
    title: "New Feature: Instant Quote Calculator Now Live!",
    excerpt: "Get instant quotes for your projects with our latest update.",
    link: "#",
  },
];

const NewsAndUpdates = () => {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <motion.h2
        className="text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        News and Updates
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        {newsItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{item.excerpt}</p>
            <a href={item.link} className="mt-4 inline-block text-blue-600 dark:text-blue-400">
              Read More
            </a>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold animate-pulse"
        >
          Stay Updated – Subscribe for News & Offers
        </motion.button>
      </div>
    </section>
  );
};

export default NewsAndUpdates;
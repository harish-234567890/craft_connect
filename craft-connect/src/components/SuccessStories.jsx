import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "I found the perfect carpenter through Craft Connect for my new kitchen!",
    author: "Sarah M., Homeowner",
  },
  {
    quote: "Thanks to Craft Connect, I’m booked with steady work and great reviews!",
    author: "Mike R., Professional Carpenter",
  },
  {
    quote: "The instant quote feature saved me hours of searching for a plumber!",
    author: "Emily T., Customer",
  },
];

const SuccessStories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Auto-slide every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-800">
      <motion.h2
        className="text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Success Stories
      </motion.h2>
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg text-center"
          whileHover={{ scale: 1.05 }}
        >
          <p className="text-lg italic text-gray-600 dark:text-gray-300">{`"${testimonials[currentIndex].quote}"`}</p>
          <p className="mt-4 font-semibold">{testimonials[currentIndex].author}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessStories;
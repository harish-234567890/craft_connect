import { motion } from "framer-motion";

const CareerOpportunities = () => {
  return (
    <section className="py-16 bg-blue-50 dark:bg-gray-900">
      <motion.h2
        className="text-4xl font-bold text-center mb-8"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Join the Craft Connect Team – Innovate, Lead, and Grow!
      </motion.h2>
      <div className="text-center">
        <motion.button
          whileHover={{
            background: "linear-gradient(to right, #3b82f6, #10b981)",
            boxShadow: "0 0 20px rgba(0, 255, 0, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold"
        >
          Explore Careers
        </motion.button>
      </div>
    </section>
  );
};

export default CareerOpportunities;
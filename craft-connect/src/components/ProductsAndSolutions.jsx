// src/components/ProductsAndSolutions.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Tab } from "@headlessui/react";

const categories = [
  {
    name: "Carpenter.ai",
    description: "Connect with skilled woodwork experts for custom craftsmanship.",
    icon: "🪚",
  },
  {
    name: "Electrician.ai",
    description: "Fast and reliable electrical services at your fingertips.",
    icon: "⚡",
  },
  {
    name: "Plumber.ai",
    description: "Instant solutions for all your plumbing needs.",
    icon: "🚰",
  },
];

const ProductsAndSolutions = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      {/* Section Title with Animation */}
      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Discover Our Specialized Solutions
      </motion.h2>

      {/* Tab Navigation */}
      <Tab.Group selectedIndex={selectedIndex} onChange={setSelectedIndex}>
        <Tab.List className="flex justify-center space-x-4 mb-8">
          {categories.map((category, index) => (
            <Tab
              key={index}
              className={({ selected }) =>
                `px-6 py-3 rounded-full font-semibold transition-all duration-300 outline-none ${
                  selected
                    ? "bg-primary text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-primary hover:text-white"
                }`
              }
            >
              {category.name}
            </Tab>
          ))}
        </Tab.List>

        {/* Tab Content Panels */}
        <Tab.Panels className="max-w-4xl mx-auto px-4">
          {categories.map((category, index) => (
            <Tab.Panel key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center p-6 bg-gray-100 dark:bg-gray-800 rounded-lg"
              >
                <span className="text-5xl mb-4 block">{category.icon}</span>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mt-4">
                  {category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  {category.description}
                </p>
              </motion.div>
            </Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>
    </section>
  );
};

export default ProductsAndSolutions;
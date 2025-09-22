// src/components/Hero.jsx
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.5 } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center bg-gray-800 text-white">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center px-4">
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-4"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          Craft Connect – Empowering Skilled Hands, Transforming Homes
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl mb-8"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          Your one-stop platform for finding trusted professionals and services.
        </motion.p>
        <div className="flex justify-center space-x-4">
          <motion.a
            href="#find-professional"
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            Find a Professional
          </motion.a>
          <motion.a
            href="#join-professional"
            className="bg-secondary text-white px-6 py-3 rounded-lg font-semibold"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            Join as a Professional
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
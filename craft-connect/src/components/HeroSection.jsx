import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const subheadline = "Your one-stop platform for finding trusted professionals in carpentry, plumbing, electrical work, and more.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < subheadline.length) {
        setTypedText(subheadline.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Craft Connect – Empowering Skilled Hands, Transforming Homes
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {typedText}
        </motion.p>
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(255,255,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold"
          >
            Find a Professional
          </motion.button>
          <motion.button
            whileHover={{ borderColor: "rgba(255,255,255,1)" }}
            className="px-6 py-3 border-2 border-white text-white rounded-full font-semibold"
          >
            Join as a Professional
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
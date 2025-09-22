import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Preloader = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 2000); // Simulate loading
  }, []);

  return (
    <>
      {isLoading ? (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-gray-900 z-50"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <motion.div
            className="text-white text-4xl font-bold"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            Craft Connect
          </motion.div>
        </motion.div>
      ) : (
        children
      )}
    </>
  );
};

export default Preloader;
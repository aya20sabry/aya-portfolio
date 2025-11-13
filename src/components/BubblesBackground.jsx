// components/BubblesBackground.js
import React from "react";
import { motion } from "framer-motion";

const BubblesBackground = () => {
  const bubbles = Array.from({ length: 10 });
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-lightBlue/20 rounded-full blur-2xl"
          style={{
            width: Math.random() * 120 + 60 + "px",
            height: Math.random() * 120 + 60 + "px",
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, -20, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default BubblesBackground;

import React from "react";
import TypeAnimation from "react-type-animation";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center text-center md:text-left px-6 overflow-hidden">
      {/* الكور المتحركة في الخلفية */}
      {/* <BubblesBackground /> */}

      {/* الصورة الشخصية */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="md:w-1/3 flex justify-center mb-8 md:mb-0"
      >
        <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-lightBlue shadow-lg shadow-lightBlue/30">
          <img
            src="/Ayaa.PNG" // ← هنا حطي صورتك (احفظيها باسم my-photo.jpg داخل مجلد public)
            alt="Aya Sabry"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* الكتابة والأنيميشن */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="md:w-1/2 flex flex-col items-center md:items-start"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Aya Sabry</h1>

        <TypeAnimation
          sequence={[
            "Frontend Developer 💻",
            2000,
            "React Developer ⚛️",
            2000,
            "Full-stack MEARN 🚀",
            2000,
          ]}
          speed={50}
          className="text-lightBlue text-2xl md:text-3xl mb-6"
          repeat={Infinity}
        />

        <p className="max-w-xl text-sm md:text-base text-white/80 mb-6">
          Passionate Software Engineer with a strong foundation in full-stack web
          development. I build performant, accessible, and beautiful web experiences
          using React, Angular and Node.js.
        </p>

        <div className="flex gap-4">
          <motion.a
            whileHover={{ scale: 1.04 }}
            href="/projects"
            className="px-6 py-3 border border-lightBlue rounded-full text-lightBlue hover:bg-lightBlue hover:text-[var(--dark)] transition"
          >
            View Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            href="/contact"
            className="px-6 py-3 bg-lightBlue rounded-full text-[var(--dark)]"
          >
            Contact Me
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

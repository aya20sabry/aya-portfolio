import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  'React', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS',
  'Node.js', 'Express', 'MongoDB', 'Redux', 'Zustand', 'Next.js'
];

export default function About(){
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">
      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="max-w-3xl text-center">
        <h2 className="text-3xl font-semibold mb-4">About Me</h2>
        <p className="text-white/80 mb-6">
          Passionate Software Engineer with a strong foundation in full-stack web development, leveraging expertise in modern technologies like Angular, React, and Node.js.
          Currently leading and developing dynamic web applications 
          and enhancing user experiences through optimization and design building strong performance.
          and I have one year of experience working at AITSP on an ERP system using React.
        </p>

        <h3 className="text-xl font-medium mb-3">Skills</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {skills.map(s=>(
            <motion.div key={s} whileHover={{scale:1.03}} className="px-3 py-2 border border-white/5 rounded-md text-sm text-white/90">
              {s}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

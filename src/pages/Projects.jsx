import React from 'react';
import { motion } from 'framer-motion';

const data = [
  {
    title: 'Hotel Booking Website',
    desc: 'Built using Angular & Next. Booking flows, responsive UI.',
    tech: ['Angular','React','JavaScript'],
    github: 'https://github.com/aya20sabry/Booking_Next'
  },
  {
    title: 'Movie Website',
    desc: 'React app with Redux for state management and optimized UI.',
    tech: ['React','Redux','JavaScript'],
    // github: 'https://github.com/aya20sabry/Movie_Website'
  },
  {
    
      title: 'E-Commerce Website',
      desc: 'E-Commerce site  built with React, featuring a responsive UI, shopping cart, and product management.',
      tech: ['React', 'Redux', 'JavaScript', 'Tailwind CSS', 'Nest.js'],
      github: 'https://github.com/aya20sabry/admin-dashboard-ecommerce-react.js'
  }
    
  
];

export default function Projects() {
  return (
    <section className="min-h-screen px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {data.map(p => (
            <motion.div 
              key={p.title} 
              initial={{opacity:0, y:8}} 
              animate={{opacity:1, y:0}} 
              transition={{duration:0.4}} 
              className="bg-[rgba(255,255,255,0.03)] p-4 rounded-lg border border-white/5"
            >
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-white/80 mb-3">{p.desc}</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {p.tech.map(t => (
                  <span key={t} className="text-xs px-2 py-1 border border-white/5 rounded">{t}</span>
                ))}
              </div>
              <div className="flex gap-2">
                <a 
                  className="text-sm underline text-lightBlue" 
                  href={p.github} 
                  target="_blank" 
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

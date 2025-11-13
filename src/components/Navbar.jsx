import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Projects', to: '/projects' },
  { name: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed w-full top-0 left-0 bg-[rgba(10,10,10,0.85)] backdrop-blur-md z-50 border-b border-white/5">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-lightBlue text-2xl font-bold">Aya.dev</Link>

        <div className="hidden md:flex gap-8 items-center">
          {links.map(l => (
            <Link key={l.name} to={l.to} className={location.pathname===l.to ? 'text-lightBlue' : 'hover:text-lightBlue transition'}>
              {l.name}
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button aria-label="menu" onClick={()=>setOpen(v=>!v)} className="text-lightBlue text-2xl">☰</button>
        </div>
      </div>

      <AnimatePresence>
      {open && (
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="md:hidden bg-[var(--dark)] border-t border-lightBlue">
          {links.map(l=>(
            <Link key={l.name} to={l.to} onClick={()=>setOpen(false)} className="block py-3 px-6 text-center hover:bg-lightBlue/10">
              {l.name}
            </Link>
          ))}
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
}

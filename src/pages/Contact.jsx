import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-[rgba(255,255,255,0.02)] p-6 rounded-lg border border-white/5"
      >
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-white/80 mb-4">
          You can reach me using the contacts below — pulled from CV.
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-medium w-24">Email</span>
            <a href="mailto:ayasabry551999@gmail.com" className="text-lightBlue">
              ayasabry551999@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-medium w-24">Phone</span>
            <a href="tel:01013871850" className="text-lightBlue">
              01013871850
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-medium w-24">Location</span>
            <span>Qena, Egypt</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-medium w-24">LinkedIn</span>
            <a
              className="text-lightBlue underline"
              href="https://www.linkedin.com/in/aya-sabry-3257152a6"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-medium w-24">GitHub</span>
            <a
              className="text-lightBlue underline"
              href="https://github.com/aya20sabry"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

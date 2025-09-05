'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function FinalCTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-gray-900 py-20 px-4 sm:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-white mb-8 tracking-tight"
        >
          Ready to Attract High-Ticket Clients?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Stop struggling with inconsistent client acquisition. Let's build a system that works for you.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="mailto:vaidiksule@gmail.com"
            className="bg-white hover:bg-gray-100 text-gray-900 font-medium py-4 px-8 rounded-xl text-lg transition-colors duration-200 shadow-sm hover:shadow-md"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Let's Talk
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/vaidiksule"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white font-medium py-4 px-8 rounded-xl text-lg transition-colors duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Connect on LinkedIn
          </motion.a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-gray-400"
        >
          <p className="text-sm">
            Free consultation • No obligation • Let's see if we're a good fit
          </p>
        </motion.div>
      </div>
    </section>
  )
}

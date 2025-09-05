'use client'

import { motion } from 'framer-motion'
import ElevareLogo from './ElevareLogo'

export default function HeroSection() {
  return (
    <section className="bg-white py-20 px-4 sm:py-32">
      <div className="max-w-4xl mx-auto text-center">
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6 leading-tight tracking-tight"
        >
          Attract High-Ticket Coaching Clients{' '}
          <span className="text-gray-600">Without the Overwhelm</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
        >
          We help coaches & consultants design simple client acquisition funnels that bring in premium clients consistently.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="mailto:vaidiksule@gmail.com"
            className="bg-gray-900 hover:bg-gray-800 text-white font-medium py-4 px-8 rounded-xl text-lg transition-colors duration-200 shadow-sm hover:shadow-md"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Let's Talk
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/vaidiksule"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-4 px-8 rounded-xl text-lg transition-colors duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Connect on LinkedIn
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

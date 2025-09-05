'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SolutionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-white py-20 px-4 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-gray-900 text-center mb-16 tracking-tight"
        >
          The Funnel That Attracts High-Ticket Clients
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-16"
        >
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            I set up a clear, simple client acquisition system for you:
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-white text-2xl font-semibold">1</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">
              Position Your Offer
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We clarify your unique value proposition and create messaging that resonates with your ideal high-ticket clients.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-white text-2xl font-semibold">2</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">
              Build Conversion-Focused Landing Page
            </h3>
            <p className="text-gray-600 leading-relaxed">
              A professional landing page designed to convert visitors into qualified leads who are ready to invest.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-white text-2xl font-semibold">3</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 tracking-tight">
              Create Automated Follow-Up Flow
            </h3>
            <p className="text-gray-600 leading-relaxed">
              An automated nurture sequence that builds trust and guides prospects toward booking discovery calls.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-2xl font-medium text-gray-800 tracking-tight">
            So you spend less time chasing, more time coaching.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

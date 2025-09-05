'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AuthoritySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="bg-gray-50 py-20 px-4 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold text-gray-900 text-center mb-16 tracking-tight"
        >
          Why Work With Me?
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-sm p-12 hover:shadow-md transition-shadow duration-200"
        >
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-white text-2xl font-semibold">V</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4 tracking-tight">
              Vaidik Sule
            </h3>
            <p className="text-lg text-gray-600 font-medium">
              Digital Funnel Expert & Tech Strategist
            </p>
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-lg leading-relaxed mb-8 font-light">
              I've built full-scale projects and helped businesses simplify client acquisition. 
              My strength is translating complex tech into simple growth systems that actually work.
            </p>
            
            <p className="text-lg leading-relaxed mb-12 font-light">
              With a background in technology and a passion for helping coaches succeed, 
              I understand both the technical side of digital marketing and the human side of coaching businesses.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Full-stack development experience</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Conversion-focused design</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Automation expertise</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-gray-700">Coaching industry knowledge</span>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <a
              href="https://linkedin.com/in/vaidiksule"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
            >
              Connect with me on LinkedIn
              <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

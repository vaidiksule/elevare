'use client'

import { motion } from 'framer-motion'
import ElevareLogo from './ElevareLogo'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ElevareLogo />
        </motion.div>
      </div>
    </header>
  )
}

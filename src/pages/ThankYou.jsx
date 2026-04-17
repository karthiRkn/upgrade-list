import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ThankYou() {
  return (
    <div className="bg-background text-text min-h-screen flex items-center justify-center py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading text-text">Thank You!</h1>
          <p className="text-xl text-muted mb-8">
            We've received your message and will get back to you within 24 hours.
          </p>
          <Link 
            to="/" 
            className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition inline-block"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Hero({ title, subtitle, buttons = true }) {
  const showcaseImages = [
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1920&h=1080&fit=crop'
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % showcaseImages.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [showcaseImages.length])

  return (
    <section className="relative text-white py-32 md:py-48 overflow-hidden min-h-[600px] flex items-center">
      {/* Full-width Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img
              src={showcaseImages[currentIndex]}
              alt={`Design showcase ${currentIndex + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-heading text-white drop-shadow-lg">{title}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 drop-shadow-md">{subtitle}</p>
          
          {buttons && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="#contact" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition text-center shadow-lg">
                Get a Free Quote
              </a>
              <a href="#services" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary transition text-center backdrop-blur-sm">
                Our Services
              </a>
            </div>
          )}

          {/* Dots indicator */}
          {buttons && (
            <div className="flex justify-center gap-2 mt-8">
              {showcaseImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

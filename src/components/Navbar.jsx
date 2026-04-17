import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="bg-background border-b border-muted/30 sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">↗</span>
            </div>
            <span className="text-2xl font-bold text-text font-heading">Upgrade Groups</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-text hover:text-primary transition">About</a>
            <a href="#services" className="text-text hover:text-primary transition">Services</a>
            <a href="#pricing" className="text-text hover:text-primary transition">Pricing</a>
            <a href="#contact" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition font-semibold">
              Get a Free Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-text" onClick={toggleMenu}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a href="#about" className="block px-4 py-2 text-text hover:bg-muted/20 rounded" onClick={toggleMenu}>About</a>
            <a href="#services" className="block px-4 py-2 text-text hover:bg-muted/20 rounded" onClick={toggleMenu}>Services</a>
            <a href="#pricing" className="block px-4 py-2 text-text hover:bg-muted/20 rounded" onClick={toggleMenu}>Pricing</a>
            <a href="#contact" className="block bg-primary text-white px-4 py-2 rounded-full text-center font-semibold" onClick={toggleMenu}>Get a Free Quote</a>
          </div>
        )}
      </div>
    </nav>
  )
}

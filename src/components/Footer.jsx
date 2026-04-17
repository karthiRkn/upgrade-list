import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-background border-t border-muted/30 text-text mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          {/* Left */}
          <div className="text-muted">
            © 2025 Upgrade Groups. All rights reserved.
          </div>

          {/* Center */}
          <div className="text-center">
            <p className="text-text font-semibold font-heading">Upgrade Groups</p>
            <p className="text-muted text-sm">Professional Design & Development</p>
          </div>

          {/* Right Links */}
          <div className="flex flex-wrap justify-center md:justify-end gap-4 text-muted">
            <a href="#services" className="hover:text-primary transition">Services</a>
            <span>·</span>
            <a href="#portfolio" className="hover:text-primary transition">Portfolio</a>
            <span>·</span>
            <a href="#pricing" className="hover:text-primary transition">Pricing</a>
            <span>·</span>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
            <span>·</span>
            <Link to="/privacy" className="hover:text-primary transition">Privacy</Link>
          </div>
        </div>

        <div className="text-center text-muted text-sm">
          <p>Bangalore, India · Available for Full Time, Freelance & Remote Work</p>
        </div>
      </div>
    </footer>
  )
}

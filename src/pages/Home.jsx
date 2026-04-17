import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import ContactForm from '../components/ContactForm'
import SEO from '../components/SEO'
import { FiGlobe, FiDatabase, FiZap, FiImage, FiAward } from 'react-icons/fi'

export default function Home() {
  const services = [
    {
      number: '01',
      title: 'UI/UX Design',
      description: 'Mobile app and web interface design with user-centered approach for iOS, Android, and web platforms.',
      technologies: ['Figma', 'Adobe XD', 'User Research']
    },
    {
      number: '02',
      title: 'Web Design',
      description: 'Landing pages, business websites, and dashboards with modern, responsive designs.',
      technologies: ['HTML', 'CSS', 'WordPress', 'Responsive']
    },
    {
      number: '03',
      title: 'Logo Design',
      description: 'Unique, memorable logos and brand identity that represent your business perfectly.',
      technologies: ['Figma', 'Illustrator', 'Brand Identity']
    },
    {
      number: '04',
      title: 'Poster Design',
      description: 'Eye-catching posters for events, promotions, social media, and print materials.',
      technologies: ['Illustrator', 'Photoshop', 'Canva']
    },
    {
      number: '05',
      title: 'Graphic Design',
      description: 'Marketing materials, social media graphics, banners, and merchandise design.',
      technologies: ['Photoshop', 'Illustrator', 'Canva']
    }
  ]

  const reasons = [
    { title: 'Affordable Pricing', desc: 'For startups and small businesses' },
    { title: 'Fast Delivery', desc: 'Most projects done in 3–7 days' },
    { title: 'Modern Designs', desc: 'Clean, user-friendly designs' },
    { title: 'Mobile Responsive', desc: 'Works on all devices' },
    { title: 'Free Revisions', desc: 'Included in every project' },
    { title: 'Dedicated Support', desc: 'After delivery support' },
    { title: '100% Custom', desc: 'No templates used' },
    { title: 'Experienced Designer', desc: 'Based in Bangalore, India' }
  ]

  const process = [
    { step: '01', title: 'Discovery', desc: 'We understand your business, goals, and target audience.' },
    { step: '02', title: 'Design', desc: 'We create wireframes and visual mockups for your approval.' },
    { step: '03', title: 'Development', desc: 'We build your website or design with clean, optimized code.' },
    { step: '04', title: 'Review', desc: 'You review and request changes — we revise until you\'re happy.' },
    { step: '05', title: 'Delivery', desc: 'Final files or live website handed over with full documentation.' }
  ]

  const portfolio = [
    { title: 'Tinyvers — Baby Activity Kit Website', category: 'Web Design', image: '' },
    { title: 'Searching for Stay — Real Estate App', category: 'UI/UX Design', image: '' },
    { title: 'Stay Coffee Break — Coffee App', category: 'Mobile App UI', image: '' },
    { title: 'Best Business Loan App', category: 'Fintech UI', image: '' },
    { title: 'Diwali Lamp Store — E-Commerce', category: 'Mobile App UI', image: '' },
    { title: 'Techpecsor — Logo Design', category: 'Logo Design', image: '' },
    { title: 'Mamy Studio — Logo Design', category: 'Logo Design', image: '' },
    { title: 'Business Website Designer Poster', category: 'Poster Design', image: '' },
    { title: 'Killahora Cidery — Website', category: 'Web Design', image: '' },
    { title: 'Fitness Website UI', category: 'Web Design', image: '' },
    { title: 'UX/UI Roadmap Illustration', category: 'Illustration', image: '' },
    { title: 'Techpector App — UI Concept', category: 'Mobile App UI', image: '' }
  ]

  const pricing = [
    {
      name: 'UI/UX Design',
      price: '₹4,999',
      includes: ['Mobile or Web UI', '3-5 screens', '2 revisions', 'Figma source files']
    },
    {
      name: 'Web Design',
      price: '₹5,999',
      includes: ['Landing page design', 'Mobile responsive', 'Modern layout', 'HTML/CSS ready']
    },
    {
      name: 'Logo Design',
      price: '₹999',
      includes: ['3 concepts', '2 revisions', 'All file formats', 'PNG, SVG, PDF']
    },
    {
      name: 'Poster Design',
      price: '₹499',
      includes: ['1 poster', '2 revisions', 'Print ready', 'Digital ready']
    },
    {
      name: 'Brand Identity',
      price: '₹7,999',
      includes: ['Logo design', 'Color palette', 'Typography', 'Brand guidelines']
    },
    {
      name: 'Full Package',
      price: '₹14,999',
      includes: ['Website design', 'Logo design', '2 posters', 'Best value']
    }
  ]

  return (
    <div className="bg-background">
      <SEO 
        title="Upgrade Groups — Professional UI/UX Design & Web Development Services in Bangalore"
        description="Upgrade Groups - Transform your digital presence with expert UI/UX design, web development, logo design, and brand identity services. Based in Bangalore, serving clients worldwide. Get a free quote today!"
        keywords="Upgrade Groups, UI/UX design Bangalore, web design services, logo design, brand identity, mobile app design, website development, graphic design, poster design, Figma design, responsive web design, freelance designer India"
        url="https://upgrade-three.vercel.app/"
      />
      <Hero
        title="We Build Digital That Grows."
        subtitle="UI/UX Designer & Web Developer based in Bangalore, India. I craft beautiful interfaces, websites, logos, and graphics that help your business stand out."
      />

      {/* About Section */}
      <section id="about" className="py-20 bg-background/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-6 font-heading">About Me</h2>
            <p className="text-lg text-muted leading-relaxed mb-6">
              I am a UI/UX, Web, and Graphic Designer based in Bangalore, India with experience in designing user interfaces for mobile apps, websites, logos, and marketing materials. I focus on creating clean, modern, and user-friendly designs that solve real problems and deliver great experiences.
            </p>
            <blockquote className="text-xl text-text/80 italic border-l-4 border-primary pl-6 py-4 mb-8">
              "User interface design is the design of user interfaces for machines and software — with the focus on maximizing usability and the user experience."
            </blockquote>
            <div className="flex flex-wrap justify-center gap-6 text-muted">
              <div>
                <span className="text-3xl font-bold text-primary block">238+</span>
                <span className="text-sm">Project Views</span>
              </div>
              <div>
                <span className="text-3xl font-bold text-primary block">25+</span>
                <span className="text-sm">Appreciations</span>
              </div>
              <div>
                <span className="text-3xl font-bold text-primary block">4+</span>
                <span className="text-sm">Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 text-center font-heading">What We Do</h2>
            <p className="text-muted text-center mb-12 text-lg">We offer end-to-end design and development services for businesses of all sizes.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ServiceCard {...service} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-12 text-center font-heading">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reasons.map((reason, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-background border border-muted/30 p-6 rounded-xl text-center hover:border-primary transition-all"
                >
                  <div className="text-4xl mb-3">✅</div>
                  <p className="text-lg font-semibold text-text mb-1">{reason.title}</p>
                  <p className="text-sm text-muted">{reason.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Process */}
      <section id="process" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-12 text-center font-heading">How We Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {process.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-background border border-muted/30 p-6 rounded-xl hover:border-secondary transition-all"
                >
                  <div className="text-secondary text-3xl font-bold mb-3">{item.step}</div>
                  <h3 className="text-xl font-bold text-text mb-2 font-heading">{item.title}</h3>
                  <p className="text-muted text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 text-center font-heading">Simple, Transparent Pricing</h2>
            <p className="text-muted text-center mb-12 text-lg">All prices are starting prices. Final quote depends on project scope.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pricing.map((pkg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-background border border-muted/30 p-8 rounded-xl hover:border-primary transition-all"
                >
                  <h3 className="text-2xl font-bold text-text mb-2 font-heading">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-primary mb-6">{pkg.price}</div>
                  <ul className="space-y-3">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start text-muted">
                        <span className="text-primary mr-2">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 text-center font-heading">Let's Work Together</h2>
            <p className="text-muted text-center mb-12 text-lg">Tell us about your project and we'll get back to you within 24 hours.</p>
            
            <ContactForm />

            <div className="mt-12 text-center space-y-3">
              <p className="text-muted">📧 Email: techpecsor@gmail.com</p>
              <p className="text-muted">📱 WhatsApp: <a href="https://wa.me/917449101522" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">+91-7449101522</a></p>
              <p className="text-muted">📍 Location: Bangalore, India (Remote — available worldwide)</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading">Ready to Upgrade Your Business?</h2>
            <p className="text-xl text-white/90 mb-8">Let's create something amazing together.</p>
            <a href="#contact" className="bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition inline-block">
              Get a Free Quote
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

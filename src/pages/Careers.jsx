import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import { FiArrowRight } from 'react-icons/fi'

export default function Careers() {
  const positions = [
    {
      title: 'Frontend Developer',
      level: 'Mid-Senior',
      description: 'Build beautiful and responsive user interfaces using React and modern web technologies.'
    },
    {
      title: 'Backend Developer',
      level: 'Mid-Senior',
      description: 'Develop scalable backend systems using Node.js, Spring Boot, and cloud technologies.'
    },
    {
      title: 'Full Stack Developer',
      level: 'Mid-Senior',
      description: 'Work across the entire stack to build complete web applications and solutions.'
    },
    {
      title: 'DevOps Engineer',
      level: 'Mid-Senior',
      description: 'Design and maintain cloud infrastructure, CI/CD pipelines, and deployment systems.'
    }
  ]

  const culture = [
    'Learning opportunities',
    'Modern tools and technologies',
    'Flexible work environment',
    'Collaborative engineering team',
    'Career growth and mentorship',
    'Competitive compensation'
  ]

  return (
    <div>
      <Hero
        title="Join Our Team"
        subtitle="Help us build the future of technology"
        buttons={false}
      />

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-12 text-center">Open Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {positions.map((position, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-background p-6 rounded-lg border-l-4 border-primary hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-secondary">{position.title}</h3>
                    <span className="bg-primary text-white text-sm px-3 py-1 rounded-full">{position.level}</span>
                  </div>
                  <p className="text-gray-700 mb-4">{position.description}</p>
                  <button className="flex items-center text-primary font-semibold hover:gap-2 transition-all">
                    Apply Now <FiArrowRight className="ml-2" />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Culture */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-12 text-center">Our Work Culture</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {culture.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-lg shadow-md text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-3">✓</div>
                  <p className="text-gray-700 font-semibold">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Don't see a position that fits?</h2>
            <p className="text-xl text-blue-100 mb-8">Send us your resume and let's talk about opportunities.</p>
            <a href="mailto:careers@upgradeit.com" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
              Send Your Resume
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

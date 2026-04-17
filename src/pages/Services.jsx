import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { FiCode, FiServer, FiCloud, FiCompass } from 'react-icons/fi'

export default function Services() {
  const serviceCategories = [
    {
      title: 'Web Development',
      items: ['Business Websites', 'SaaS Platforms', 'Web Applications', 'E-commerce Systems']
    },
    {
      title: 'Enterprise Software',
      items: ['ERP Systems', 'HRM Systems', 'Manufacturing Systems', 'Inventory Systems']
    },
    {
      title: 'Cloud & DevOps',
      items: ['Cloud Architecture', 'Deployment Pipelines', 'Infrastructure Automation', 'CI/CD Setup']
    },
    {
      title: 'IT Consulting',
      items: ['Architecture Design', 'Technology Selection', 'System Optimization', 'Digital Transformation']
    }
  ]

  const services = [
    {
      icon: FiCode,
      title: 'Web Development',
      description: 'Custom websites and web applications using modern technologies.',
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript']
    },
    {
      icon: FiServer,
      title: 'Enterprise Software',
      description: 'Custom enterprise applications such as ERP and HRM systems.',
      technologies: ['Spring Boot', 'PostgreSQL', 'Java', 'Python']
    },
    {
      icon: FiCloud,
      title: 'Cloud Solutions',
      description: 'Cloud infrastructure, DevOps, and scalable deployments.',
      technologies: ['Azure', 'AWS', 'Docker', 'Kubernetes']
    },
    {
      icon: FiCompass,
      title: 'IT Consulting',
      description: 'Architecture planning, optimization, and digital transformation.',
      technologies: ['Strategy', 'Architecture', 'Optimization']
    }
  ]

  return (
    <div>
      <Hero
        title="Our Services"
        subtitle="Comprehensive IT solutions tailored to your business needs"
        buttons={false}
      />

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {serviceCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-md"
              >
                <h3 className="text-2xl font-bold text-secondary mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-12 text-center">Technologies We Use</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['React', 'Next.js', 'Node.js', 'TypeScript', 'Azure', 'AWS', 'Docker', 'Kubernetes', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Python'].map((tech, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-background p-6 rounded-lg text-center border-2 border-primary"
                >
                  <p className="font-semibold text-secondary">{tech}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

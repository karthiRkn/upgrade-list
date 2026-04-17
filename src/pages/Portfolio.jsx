import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'

export default function Portfolio() {
  const projects = [
    {
      name: 'HRM Management System',
      description: 'Complete human resource management platform with employee tracking, payroll, and performance management.',
      technologies: ['React', 'Node.js', 'MongoDB']
    },
    {
      name: 'Manufacturing ERP System',
      description: 'Enterprise resource planning system for manufacturing operations including inventory and production management.',
      technologies: ['React', 'Spring Boot', 'PostgreSQL']
    },
    {
      name: 'E-commerce Platform',
      description: 'Full-featured e-commerce platform with product catalog, shopping cart, and payment integration.',
      technologies: ['Next.js', 'Node.js', 'PostgreSQL']
    },
    {
      name: 'Automation Dashboard',
      description: 'Real-time analytics dashboard with data visualization and automation controls.',
      technologies: ['React', 'D3.js', 'Node.js']
    },
    {
      name: 'Cloud Migration Suite',
      description: 'Tools and services for seamless migration of legacy systems to cloud infrastructure.',
      technologies: ['AWS', 'Docker', 'Kubernetes']
    },
    {
      name: 'Mobile Banking App',
      description: 'Secure mobile banking application with transaction management and account services.',
      technologies: ['React Native', 'Node.js', 'PostgreSQL']
    }
  ]

  return (
    <div>
      <Hero
        title="Our Portfolio"
        subtitle="Showcase of successful projects we've delivered for our clients"
        buttons={false}
      />

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '50+', label: 'Projects Completed' },
                { number: '30+', label: 'Happy Clients' },
                { number: '100+', label: 'Team Members' },
                { number: '5+', label: 'Years Experience' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <p className="text-gray-700">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

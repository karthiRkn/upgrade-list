import { motion } from 'framer-motion'
import Hero from '../components/Hero'

export default function About() {
  return (
    <div>
      <Hero
        title="About Upgrade"
        subtitle="Transforming businesses through innovative technology solutions"
        buttons={false}
      />

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-6">Who We Are</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Upgrade is a technology-focused IT services company helping businesses modernize their digital infrastructure. Our engineers build scalable, secure, and efficient software systems that drive real business value.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Based in Chennai, India, we combine deep technical expertise with a passion for innovation. We work with businesses of all sizes to understand their unique challenges and deliver tailored solutions that exceed expectations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Help businesses upgrade their technology and digital infrastructure to achieve sustainable growth and competitive advantage in the digital economy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Our Goal</h3>
              <p className="text-gray-700 leading-relaxed">
                Upgrade the technology stack of organizations and improve operational efficiency through innovative solutions and expert guidance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Innovation', desc: 'We embrace cutting-edge technologies and creative problem-solving' },
                { title: 'Excellence', desc: 'We deliver high-quality solutions that exceed expectations' },
                { title: 'Integrity', desc: 'We build trust through transparency and honest communication' },
                { title: 'Collaboration', desc: 'We work closely with clients as true partners' },
                { title: 'Scalability', desc: 'We build systems designed to grow with your business' },
                { title: 'Support', desc: 'We provide reliable support and continuous improvement' }
              ].map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-background p-6 rounded-lg text-center"
                >
                  <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-gray-700">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

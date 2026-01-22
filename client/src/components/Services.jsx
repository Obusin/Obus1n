import { motion } from 'framer-motion'
import { Gamepad2, Code2, PenTool, Zap, Wrench, Lightbulb, CheckCircle2 } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Gamepad2,
      title: 'Full Game Development',
      description: 'Complete game development from concept to launch, including scripting, building, and testing.',
      features: ['Custom Gameplay', 'Advanced Systems', 'Quality Assurance', 'Post-Launch Support']
    },
    {
      icon: Code2,
      title: 'Custom Scripting',
      description: 'Professional Lua scripting for complex game mechanics, systems, and features.',
      features: ['Combat Systems', 'Inventory Systems', 'Data Management', 'Anti-Exploit']
    },
    {
      icon: PenTool,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces that enhance player experience and engagement.',
      features: ['Modern Design', 'Responsive Layouts', 'Animations', 'User Testing']
    },
    {
      icon: Zap,
      title: 'Game Optimization',
      description: 'Performance optimization to ensure smooth gameplay for all players.',
      features: ['Code Optimization', 'Asset Optimization', 'Server Efficiency', 'Load Testing']
    },
    {
      icon: Wrench,
      title: 'Bug Fixes & Updates',
      description: 'Ongoing maintenance, bug fixes, and feature updates for existing games.',
      features: ['Quick Turnaround', 'Thorough Testing', 'Documentation', 'Version Control']
    },
    {
      icon: Lightbulb,
      title: 'Consultation',
      description: 'Expert advice on game design, monetization strategies, and technical solutions.',
      features: ['Game Design', 'Monetization', 'Technical Planning', 'Market Analysis']
    }
  ]

  return (
    <section id="services" className="section bg-secondary-bg">
      <div className="container">
        <motion.div
	          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
	          >
	          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Our <span className="gradient-text">Services</span>
          </h2>
	          <p className="text-sm md:text-base text-gray-400">
            Comprehensive Roblox development solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-glow transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
	              whileHover={{ y: -8 }}
            >
	                <div className="card-body">
	                <div className="mb-4">
	                  <service.icon className="w-8 h-8 text-gray-200" />
	                </div>
	                  <h3 className="card-title text-lg mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
	                      <CheckCircle2 className="w-4 h-4 text-gray-200" />
                      <span>{feature}</span>
                    </li>
                ))}
              </ul>
              </div>
            </motion.div>
          ))}
        </div>

	        <motion.div
	          className="text-center mt-12 p-6 bg-neutral/30 rounded-2xl border border-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
	          <h3 className="text-xl font-semibold mb-4">Ready to bring your game idea to life?</h3>
	          <p className="text-gray-400 text-sm md:text-base mb-6">Let's discuss your project and create something amazing together</p>
          <motion.button
	            className="btn btn-primary btn-sm md:btn-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Services


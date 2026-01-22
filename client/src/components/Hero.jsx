import { motion } from 'framer-motion'
import { Gamepad2, Zap, PenTool, Server } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
	    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
	      <div className="container grid lg:grid-cols-2 gap-8 items-center relative z-10">
	        <motion.div
	          className="space-y-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
	          <motion.div
	            className="inline-flex items-center gap-2 px-4 py-2 bg-neutral/50 backdrop-blur-sm border border-white/10 rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
	            transition={{ delay: 0.2 }}
	          >
	            <Gamepad2 className="w-5 h-5 text-gray-200" />
            <span className="text-sm font-medium">Professional Roblox Developer</span>
          </motion.div>

	          <motion.h1
	            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Crafting Immersive
            <br />
            <span className="gradient-text">Roblox Experiences</span>
          </motion.h1>

	          <motion.p
	            className="text-sm md:text-base text-gray-400 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Transform your vision into reality with cutting-edge game development.
            Specializing in high-quality Roblox games that engage millions of players.
          </motion.p>

	          <motion.div
	            className="stats stats-vertical lg:stats-horizontal shadow-lg bg-neutral/50 backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
	            <div className="stat">
	              <div className="stat-value gradient-text text-xl">5M+</div>
              <div className="stat-title text-gray-400">Total Visits</div>
            </div>
	            <div className="stat">
	              <div className="stat-value gradient-text text-xl">50+</div>
              <div className="stat-title text-gray-400">Projects Completed</div>
            </div>
	            <div className="stat">
	              <div className="stat-value gradient-text text-xl">98%</div>
              <div className="stat-title text-gray-400">Client Satisfaction</div>
            </div>
          </motion.div>

	          <motion.div
	            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
	            <motion.button
	              className="btn btn-primary btn-sm md:btn-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('portfolio')}
            >
              View Portfolio
            </motion.button>
	            <motion.button
	              className="btn btn-outline btn-sm md:btn-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hidden lg:grid grid-cols-1 gap-6 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
	          <div className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-2">
            <div className="card-body items-center text-center">
	              <Zap className="w-8 h-8 mb-2 text-gray-200" />
              <h3 className="card-title">Fast Performance</h3>
              <p className="text-gray-400">Optimized code for smooth gameplay</p>
            </div>
          </div>
	          <div className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-2">
            <div className="card-body items-center text-center">
	              <PenTool className="w-8 h-8 mb-2 text-gray-200" />
              <h3 className="card-title">Creative Design</h3>
              <p className="text-gray-400">Unique and engaging experiences</p>
            </div>
          </div>
	          <div className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-2">
            <div className="card-body items-center text-center">
	              <Server className="w-8 h-8 mb-2 text-gray-200" />
              <h3 className="card-title">Scalable Systems</h3>
              <p className="text-gray-400">Built to handle millions of players</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-3 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
        <p className="text-sm">Scroll to explore</p>
      </motion.div>
    </section>
  )
}

export default Hero


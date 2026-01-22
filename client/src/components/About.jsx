import { motion } from 'framer-motion'
import { Code2, Gamepad2, Palette, Sparkles, Settings2, Zap, Award, Diamond } from 'lucide-react'

const About = () => {
  const skills = [
    { name: 'Lua Programming', level: 95, icon: Code2 },
    { name: 'Roblox Studio', level: 98, icon: Gamepad2 },
    { name: 'Game Design', level: 90, icon: Palette },
    { name: 'UI/UX Design', level: 85, icon: Sparkles },
    { name: 'Scripting Systems', level: 92, icon: Settings2 },
    { name: 'Optimization', level: 88, icon: Zap }
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
	          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            About <span className="gradient-text">The Studio</span>
          </h2>
	          <p className="text-sm md:text-base text-gray-400">
            Passionate about creating unforgettable gaming experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
	          <motion.div
	            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
	            <h3 className="text-xl font-semibold gradient-text">Crafting Excellence Since Day One</h3>
	            <p className="text-gray-400 text-sm md:text-base">
              With years of experience in Roblox game development, we specialize in creating
              high-quality, engaging experiences that captivate players and drive results.
              Our portfolio includes games with millions of visits and thousands of concurrent players.
	            </p>
	            <p className="text-gray-400 text-sm md:text-base">
              We combine technical expertise with creative vision to deliver games that not only
              look amazing but also perform flawlessly. From concept to launch, we handle every
              aspect of game development with precision and care.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
	              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Award className="w-8 h-8 text-gray-200" />
                <div>
                  <h4 className="font-bold text-lg">Award-Winning</h4>
                  <p className="text-gray-400 text-sm">Recognized for innovation and quality</p>
                </div>
              </div>
	              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Zap className="w-8 h-8 text-gray-200" />
                <div>
                  <h4 className="font-bold text-lg">Fast Delivery</h4>
                  <p className="text-gray-400 text-sm">On-time project completion guaranteed</p>
                </div>
              </div>
	              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Diamond className="w-8 h-8 text-gray-200" />
                <div>
                  <h4 className="font-bold text-lg">Premium Quality</h4>
                  <p className="text-gray-400 text-sm">Attention to every detail</p>
                </div>
              </div>
            </div>
          </motion.div>

	          <motion.div
	            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
	            <h3 className="text-xl font-semibold mb-6">Technical Expertise</h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
	                  <div className="flex justify-between items-center">
	                    <div className="flex items-center gap-2">
	                      <skill.icon className="w-5 h-5 text-gray-200" />
	                      <span className="font-medium text-sm md:text-base">{skill.name}</span>
	                    </div>
	                    <span className="text-gray-200 text-sm md:text-base font-semibold">{skill.level}%</span>
	                  </div>
	                  <div className="w-full bg-neutral/50 rounded-full h-2 overflow-hidden">
                    <motion.div
	                      className="h-full bg-white rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About


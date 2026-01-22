import { motion } from 'framer-motion'
import { User, Briefcase, Video, Star, Shield, Lock, Zap } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Mikolaj Tobjasz',
      role: 'Game Studio Owner',
      avatarIcon: Briefcase,
      rating: 5,
      text: 'Absolutely phenomenal work! The game exceeded all expectations and our player retention is through the roof. Professional, responsive, and incredibly talented.'
    },
    {
      name: 'Nathaniel Magdrid',
      role: 'Independent Developer',
      avatarIcon: User,
      rating: 5,
      text: 'Working with this studio was a game-changer. They brought my vision to life with incredible attention to detail and delivered ahead of schedule.'
    },
    {
      name: 'Hayuma',
      role: 'Content Creator',
      avatarIcon: Video,
      rating: 5,
      text: 'The quality of work is unmatched. My game went from concept to 100K+ visits in just weeks. Highly recommend for anyone serious about Roblox development.'
    },
    {
      name: 'Mark Ilagan',
      role: 'Entrepreneur',
      avatarIcon: Briefcase,
      rating: 5,
      text: "Best investment I've made. The team is professional, creative, and delivers results. My game is now generating consistent revenue thanks to their expertise."
    }
  ]

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <motion.div
	          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
	          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
	          <p className="text-sm md:text-base text-gray-400">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>

	        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
	              className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-glow transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="card-body">
	                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
	                    <Star key={i} className="w-4 h-4 text-gray-200" />
                  ))}
                </div>
	                <p className="text-gray-300 text-sm md:text-base mb-5 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
	                  <div className="text-gray-200">
	                    <testimonial.avatarIcon className="w-8 h-8" />
                  </div>
                  <div>
	                    <h4 className="font-semibold text-base md:text-lg">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

	        <motion.div
	          className="grid md:grid-cols-3 gap-6 mt-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
	          <div className="flex items-center gap-4 p-5 bg-neutral/30 rounded-lg border border-white/10">
	            <Shield className="w-7 h-7 text-gray-200" />
            <div>
	              <h4 className="font-semibold text-base md:text-lg">100% Satisfaction</h4>
              <p className="text-gray-400 text-sm">Guaranteed quality or money back</p>
            </div>
          </div>
	          <div className="flex items-center gap-4 p-5 bg-neutral/30 rounded-lg border border-white/10">
	            <Lock className="w-7 h-7 text-gray-200" />
            <div>
	              <h4 className="font-semibold text-base md:text-lg">Secure & Confidential</h4>
              <p className="text-gray-400 text-sm">Your ideas are protected</p>
            </div>
          </div>
	          <div className="flex items-center gap-4 p-5 bg-neutral/30 rounded-lg border border-white/10">
	            <Zap className="w-7 h-7 text-gray-200" />
            <div>
	              <h4 className="font-semibold text-base md:text-lg">Fast Turnaround</h4>
              <p className="text-gray-400 text-sm">On-time delivery guaranteed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials


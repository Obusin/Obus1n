import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Target, Wallet, Handshake, Mail, Twitter, CheckCircle2 } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', projectType: '', budget: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" className="section bg-secondary-bg">
      <div className="container">
        <motion.div
	          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
	          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
	          <p className="text-sm md:text-base text-gray-400">
            Ready to create something amazing? Get in touch and let's discuss your project
          </p>
        </motion.div>

	        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
	            >
	            <h3 className="text-xl font-semibold mb-5">Why Choose Us?</h3>
            <div className="space-y-4">
              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <MessageCircle className="w-7 h-7 text-gray-200" />
                <div>
	                  <h4 className="font-semibold text-base md:text-lg">Quick Response</h4>
                  <p className="text-gray-400">We respond to all inquiries within 24 hours</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Target className="w-7 h-7 text-gray-200" />
                <div>
	                  <h4 className="font-semibold text-base md:text-lg">Tailored Solutions</h4>
                  <p className="text-gray-400">Custom development to match your exact needs</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Wallet className="w-7 h-7 text-gray-200" />
                <div>
	                  <h4 className="font-semibold text-base md:text-lg">Transparent Pricing</h4>
                  <p className="text-gray-400">Clear quotes with no hidden fees</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-4 bg-neutral/30 rounded-lg border border-white/10">
	                <Handshake className="w-7 h-7 text-gray-200" />
                <div>
	                  <h4 className="font-semibold text-base md:text-lg">Long-term Partnership</h4>
                  <p className="text-gray-400">Ongoing support even after project completion</p>
                </div>
              </div>
            </div>

	            <div className="mt-6">
	              <h4 className="text-lg font-semibold mb-3">Connect With Us</h4>
              <div className="flex flex-wrap gap-4">
	                <a href="mailto:contact@obusstudio.com" className="btn btn-outline btn-sm gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Email Us</span>
                </a>
	                <a href="https://discord.gg/example" className="btn btn-outline btn-sm gap-2" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" />
                  <span>Discord</span>
                </a>
	                <a href="https://twitter.com/example" className="btn btn-outline btn-sm gap-2" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-4 h-4" />
                  <span>Twitter</span>
                </a>
              </div>
            </div>
          </motion.div>

	          <motion.div
	            className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Your Name *</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="input input-bordered w-full"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email Address *</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="input input-bordered w-full"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Project Type *</span>
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="select select-bordered w-full"
                    >
                      <option value="">Select...</option>
                      <option value="full-game">Full Game Development</option>
                      <option value="scripting">Custom Scripting</option>
                      <option value="ui-design">UI/UX Design</option>
                      <option value="optimization">Optimization</option>
                      <option value="consultation">Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Budget Range</span>
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="select select-bordered w-full"
                    >
                      <option value="">Select...</option>
                      <option value="<1k">Less than $1,000</option>
                      <option value="1k-5k">$1,000 - $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value=">10k">$10,000+</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Project Details *</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell us about your project..."
                    className="textarea textarea-bordered w-full"
                  ></textarea>
                </div>

	                <motion.button
	                  type="submit"
	                  className="btn btn-primary btn-sm md:btn-md w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Message Sent</span>
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact


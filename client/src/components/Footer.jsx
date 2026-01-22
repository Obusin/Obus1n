import { Twitter, MessageCircle, Youtube, Github } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-base-300 border-t border-white/10">
      <div className="container py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">Obu's Studio</h3>
            <p className="text-gray-400 mb-6">Creating exceptional Roblox experiences that captivate and engage millions of players worldwide.</p>
            <div className="flex gap-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-sm btn-ghost" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-sm btn-ghost" aria-label="Discord">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-sm btn-ghost" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-circle btn-sm btn-ghost" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-primary cursor-pointer transition-colors">Home</a></li>
              <li><a onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-primary cursor-pointer transition-colors">About</a></li>
              <li><a onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-primary cursor-pointer transition-colors">Services</a></li>
              <li><a onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-400 hover:text-primary cursor-pointer transition-colors">Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">Game Development</span></li>
              <li><span className="text-gray-400">Custom Scripting</span></li>
              <li><span className="text-gray-400">UI/UX Design</span></li>
              <li><span className="text-gray-400">Optimization</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2">
              <li><a href="mailto:contact@obusstudio.com" className="text-gray-400 hover:text-primary transition-colors">contact@obusstudio.com</a></li>
              <li><span className="text-gray-400">Available 24/7</span></li>
              <li><span className="text-gray-400">Response within 24h</span></li>
            </ul>
          </div>
        </div>

        <div className="divider"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>&copy; {currentYear} Obu's Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</a>
            <span>•</span>
            <a className="hover:text-primary cursor-pointer transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { Star, Eye, ThumbsUp, Heart, Pause, Play, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { sampleProjects } from '../data/projects'

const VideoModal = ({ video, onClose }) => {
  if (!video) return null

  const renderPlayer = () => {
    if (video.videoType === 'mp4') {
      return (
        <video
          src={video.videoUrl}
          controls
          autoPlay
          className="w-full h-full object-contain rounded-lg"
        />
      )
    }

    return (
      <iframe
        src={video.videoUrl}
        title={video.title}
        className="w-full h-full rounded-lg"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <motion.div
      className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-4xl aspect-video"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        {renderPlayer()}
        <button
          type="button"
          onClick={onClose}
          className="btn btn-sm btn-circle btn-ghost absolute -top-3 -right-3 bg-black/60 text-white"
          aria-label="Close video"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  )
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const Portfolio = () => {
  const [projects, setProjects] = useState([])
  const [currentPage, setCurrentPage] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(1)
  const [direction, setDirection] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerPage(3)
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2)
      } else {
        setItemsPerPage(1)
      }
    }

    updateItemsPerPage()
    window.addEventListener('resize', updateItemsPerPage)

    return () => window.removeEventListener('resize', updateItemsPerPage)
  }, [])

  useEffect(() => {
    if (!isAutoPlay || projects.length === 0) return

    const totalPages = Math.max(1, Math.ceil(projects.length / itemsPerPage))

    const interval = setInterval(() => {
      setDirection(1)
      setCurrentPage((prev) => (prev + 1) % totalPages)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay, projects.length, itemsPerPage])

	const fetchProjects = async () => {
		try {
			const url = API_BASE_URL
				? `${API_BASE_URL.replace(/\/$/, '')}/api/projects`
				: '/api/projects'
			const response = await axios.get(url)
			if (Array.isArray(response.data) && response.data.length > 0) {
				setProjects(response.data)
			} else {
				// Fallback to bundled sample data if API returns empty
				setProjects(sampleProjects)
			}
		} catch (error) {
			console.error('Error fetching projects, using static fallback:', error)
			setProjects(sampleProjects)
		}
	}

  const nextProject = () => {
    const totalPages = Math.max(1, Math.ceil(projects.length / itemsPerPage))
    setDirection(1)
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevProject = () => {
    const totalPages = Math.max(1, Math.ceil(projects.length / itemsPerPage))
    setDirection(-1)
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const goToProject = (pageIndex) => {
    setDirection(pageIndex > currentPage ? 1 : -1)
    setCurrentPage(pageIndex)
    setIsAutoPlay(false)
  }

  const handleOpenVideo = (project) => {
    if (!project.videoUrl) return
    setActiveVideo(project)
    setIsAutoPlay(false)
  }

  const handleCloseVideo = () => {
    setActiveVideo(null)
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.8
    })
  }

  if (projects.length === 0) {
    return (
      <section id="portfolio" className="section bg-secondary-bg">
        <div className="container flex justify-center">
	          <span className="loading loading-spinner loading-lg text-gray-200"></span>
        </div>
      </section>
    )
  }

	  const totalPages = Math.max(1, Math.ceil(projects.length / itemsPerPage))
	  const startIndex = currentPage * itemsPerPage
	  const visibleProjects = projects.slice(startIndex, startIndex + itemsPerPage)

  return (
    <section id="portfolio" className="section bg-secondary-bg">
      <div className="container">
	        <motion.div 
	          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
	          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
	            Video <span className="gradient-text">Portfolio</span>
	          </h2>
	          <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto">
	            Browse cinematic edits, trailers, and showcase videos highlighting Roblox experiences and studio work.
	          </p>
        </motion.div>

	        <div
	          className="relative max-w-5xl mx-auto"
	          onMouseEnter={() => setIsAutoPlay(false)}
	          onMouseLeave={() => setIsAutoPlay(true)}
	        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
	              key={currentPage}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 }
              }}
	              className="w-full"
            >
	              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
	                {visibleProjects.map((project) => (
	                  <div
	                    key={project.id || project._id || project.title}
	                    className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-xl hover:shadow-glow transition-all duration-300"
	                  >
	                    <figure className="relative group overflow-hidden">
	                      <img
	                        src={project.thumbnailUrl || project.imageUrl}
	                        alt={project.title}
	                        className="w-full h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
	                      />
	                      {project.duration && (
	                        <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-black/80 text-[0.7rem] md:text-xs text-gray-100">
	                          {project.duration}
	                        </div>
	                      )}
	                      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
	                        <motion.button
	                          type="button"
	                          onClick={() => handleOpenVideo(project)}
	                          className="btn btn-primary btn-sm md:btn-md gap-2"
	                          whileHover={{ scale: 1.05 }}
	                          whileTap={{ scale: 0.95 }}
	                        >
	                          <Play className="w-4 h-4" />
	                          <span>Watch Video</span>
	                        </motion.button>
	                      </div>
	                      {project.featured && (
	                        <div className="badge badge-outline absolute top-4 right-4 gap-1 px-3 py-1 border-white/60 text-[0.7rem] tracking-wide uppercase">
	                          <Star className="w-3 h-3 text-gray-200" />
	                          <span>Featured</span>
	                        </div>
	                      )}
	                    </figure>
	
	                    <div className="card-body p-5">
	                      <div className="flex justify-between items-start gap-4 mb-3">
	                        <h3 className="card-title text-lg md:text-xl font-semibold">{project.title}</h3>
	                        {project.category && (
	                          <div className="badge badge-outline text-[0.7rem] md:text-xs uppercase tracking-wide px-3 py-1">
	                            {project.category}
	                          </div>
	                        )}
	                      </div>
	
	                      <p className="text-gray-400 text-sm md:text-base mb-4">{project.description}</p>
	
	                      {project.stats && (
	                        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-300/40 mb-4">
	                          <div className="stat place-items-center">
	                            <div className="stat-figure text-gray-200">
	                              <Eye className="w-4 h-4" />
	                            </div>
	                            <div className="stat-value text-gray-100 text-base md:text-lg">{formatNumber(project.stats.visits)}</div>
	                            <div className="stat-title">Views</div>
	                          </div>
	                          <div className="stat place-items-center">
	                            <div className="stat-figure text-gray-200">
	                              <ThumbsUp className="w-4 h-4" />
	                            </div>
	                            <div className="stat-value text-gray-100 text-base md:text-lg">{formatNumber(project.stats.likes)}</div>
	                            <div className="stat-title">Likes</div>
	                          </div>
	                          <div className="stat place-items-center">
	                            <div className="stat-figure text-gray-200">
	                              <Heart className="w-4 h-4" />
	                            </div>
	                            <div className="stat-value text-gray-100 text-base md:text-lg">{formatNumber(project.stats.favorites)}</div>
	                            <div className="stat-title">Favorites</div>
	                          </div>
	                        </div>
	                      )}
	
	                      {project.technologies && project.technologies.length > 0 && (
	                        <div className="flex flex-wrap gap-2">
	                          {project.technologies.map((tech, index) => (
	                            <div
	                              key={index}
	                              className="badge badge-outline text-[0.7rem] md:text-xs uppercase tracking-wide px-3 py-1"
	                            >
	                              {tech}
	                            </div>
	                          ))}
	                        </div>
	                      )}
	                    </div>
	                  </div>
	                ))}
	              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevProject}
            className="btn btn-circle btn-primary absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 lg:-translate-x-full lg:left-0 shadow-glow hover:shadow-glow-lg"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextProject}
            className="btn btn-circle btn-primary absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 lg:translate-x-full lg:right-0 shadow-glow hover:shadow-glow-lg"
            aria-label="Next project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dots Indicator */}
	        <div className="flex justify-center gap-3 mt-10">
	          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToProject(index)}
	                className={`h-2.5 rounded-full transition-all duration-300 ${
	                index === currentPage
	                  ? 'w-8 bg-white shadow-glow'
	                  : 'w-3 bg-gray-600 hover:bg-gray-400'
              }`}
	              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
	        <div className="flex justify-end mt-4">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="btn btn-circle btn-sm btn-ghost"
            aria-label="Toggle autoplay"
          >
            {isAutoPlay ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>
        </div>

	        {/* Video Modal */}
	        <AnimatePresence>
	          {activeVideo && (
	            <VideoModal video={activeVideo} onClose={handleCloseVideo} />
	          )}
	        </AnimatePresence>
      </div>
    </section>
  )
}

export default Portfolio


import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { ShoppingBag, ArrowUpRight } from 'lucide-react'
import { sampleProducts } from '../data/products'


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const Products = () => {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const url = API_BASE_URL
					? `${API_BASE_URL.replace(/\/$/, '')}/api/products`
					: '/api/products'
				const response = await axios.get(url)
				const apiProducts = response.data || []
				if (Array.isArray(apiProducts) && apiProducts.length > 0) {
					setProducts(apiProducts)
				} else {
					setProducts(sampleProducts)
				}
				setError(null)
			} catch (err) {
				console.error('Error fetching products, using static fallback:', err)
				setProducts(sampleProducts)
				setError(null)
			} finally {
				setIsLoading(false)
			}
		}

		fetchProducts()
	}, [])

  if (isLoading) {
    return (
      <section id="products" className="section bg-primary-bg">
        <div className="container flex justify-center">
          <span className="loading loading-spinner loading-lg text-gray-200"></span>
        </div>
      </section>
    )
  }

  return (
    <section id="products" className="section bg-primary-bg">
      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral/60 border border-white/10 rounded-full mb-4">
            <ShoppingBag className="w-4 h-4 text-gray-200" />
            <span className="text-xs uppercase tracking-[0.2em] text-gray-300">Products</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Studio <span className="gradient-text">Products</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-3xl mx-auto">
            Curated kits, blueprints, and assets designed to accelerate your next Roblox experience.
          </p>
        </motion.div>

        {error && (
          <p className="text-center text-sm text-red-400 mb-6">{error}</p>
        )}

        {products.length === 0 ? (
          <p className="text-center text-sm text-gray-400">No products are available right now. Check back soon.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.article
                key={product.id || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="card bg-neutral/50 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
              >
                {product.imageUrl && (
                  <figure className="aspect-video w-full overflow-hidden border-b border-white/10">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                )}
                <div className="card-body gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    {product.price != null && (
                      <span className="text-sm text-gray-200 font-medium whitespace-nowrap">
                        {product.currency === 'USD' ? '$' : ''}
                        {product.price}
                      </span>
                    )}
                  </div>
                  {product.description && (
                    <p className="text-sm md:text-base text-gray-400">
                      {product.description}
                    </p>
                  )}
                  {product.tags && product.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="badge badge-outline text-[0.7rem] md:text-xs uppercase tracking-wide px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {product.ctaUrl && (
                    <div className="mt-3">
                      <motion.a
                        href={product.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm w-full justify-between"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>View Product</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.a>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Products

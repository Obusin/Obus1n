import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const router = express.Router()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataPath = path.join(__dirname, '..', 'data', 'products.json')

let cachedProducts = null

const loadProducts = () => {
  try {
    if (cachedProducts) return cachedProducts
    const raw = fs.readFileSync(dataPath, 'utf-8')
    cachedProducts = JSON.parse(raw)
    return cachedProducts
  } catch (err) {
    console.error('Error loading products data:', err)
    return []
  }
}

router.get('/', (req, res) => {
  const products = loadProducts()
  res.json(products)
})

router.get('/:id', (req, res) => {
  const products = loadProducts()
  const product = products.find((p) => p.id === req.params.id)
  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }
  res.json(product)
})

export default router

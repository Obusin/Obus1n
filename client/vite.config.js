import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const isProd = process.env.NODE_ENV === 'production'

export default defineConfig({
	plugins: [react()],
	// For GitHub Pages project site: https://obusin.github.io/Obus1n/
	// Use subpath base only in production so local dev stays at '/'
	base: isProd ? '/Obus1n/' : '/',
	server: {
		port: 3000,
		proxy: {
			'/api': {
				target: 'http://localhost:5000',
				changeOrigin: true,
			}
		}
	}
})


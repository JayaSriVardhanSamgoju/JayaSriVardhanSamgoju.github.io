import { defineConfig, configDefaults } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  envPrefix: ['VITE_', 'REACT_APP_EMAILJS_'],
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'motion/react',
      'lenis',
      'lenis/react',
      'lucide-react',
      'cmdk',
      '@emailjs/browser',
    ],
  },
  test: {
    exclude: [...configDefaults.exclude, 'unslop/**'],
  },
})

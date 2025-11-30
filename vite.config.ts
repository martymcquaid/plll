import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/56bf52dd-b684-4461-956f-9da2779a1abe/preview/',
  plugins: [react()],
  server: {
    port: 5117,
    host: '0.0.0.0',
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5117,
    }
  }
})

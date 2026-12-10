import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 3000, allowedHosts: ['pv-833bab82938c-a37l-594accd3-d26d-4ede-89ff-dd768ab477e1.freebuff.site'] },
  preview: { host: '0.0.0.0', port: 3000 },
})

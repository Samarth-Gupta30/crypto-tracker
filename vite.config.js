import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Both plugins must run side-by-side to process React and Tailwind simultaneously
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})

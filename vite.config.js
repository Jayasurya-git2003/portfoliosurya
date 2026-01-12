import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // இந்த வரியை சேர்க்கவும்

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // இதையும் plugins-க்குள் சேர்க்கவும்
  ],
})
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 用 './' 才能部署到 GitHub Pages 的子路径下
export default defineConfig({
  plugins: [vue()],
  base: './'
})

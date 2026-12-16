


import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        services: resolve(__dirname, 'services.html'), 
        portfolio: resolve(__dirname, 'portfolio.html'),
        blog: resolve(__dirname, 'blog.html'),
        blogpost: resolve(__dirname, 'blog-post.html'),
        blogpost2: resolve(__dirname, 'blog-post2.html'),
        blogpost3: resolve(__dirname, 'blog-post3.html'),
        blogpost4: resolve(__dirname, 'blog-post4.html'),
        blogpost5: resolve(__dirname, 'blog-post5.html'),
        blogpost6: resolve(__dirname, 'blog-post6.html'),
        components: resolve(__dirname, 'components.html'),
)}




export default defineConfig({
  plugins: [tailwindcss()],

    server:{
    open:true
  }
})



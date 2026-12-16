
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [tailwindcss()],

  // server: {
  //   open: true
  // },

  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        services: resolve(__dirname, 'services.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        blog: resolve(__dirname, 'blog.html'),
        blog_post1: resolve(__dirname, 'blog-post.html'),
        blog_post2: resolve(__dirname, 'blog-post2.html'),
        blog_post3: resolve(__dirname, 'blog-post3.html'),
        blog_post4: resolve(__dirname, 'blog-post4.html'),
        blog_post5: resolve(__dirname, 'blog-post5.html'),
        blog_post6: resolve(__dirname, 'blog-post6.html'),
        components: resolve(__dirname, 'components.html'),
      },
    },
  },
})

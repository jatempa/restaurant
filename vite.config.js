export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:3000', // your server port
    },
  },
});

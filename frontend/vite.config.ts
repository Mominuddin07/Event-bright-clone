import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://eventhub-alb-878277443.us-east-2.elb.amazonaws.com',
      },
    },
  },
});
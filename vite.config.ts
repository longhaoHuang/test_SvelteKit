import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {

  return {
    plugins: [
      sveltekit(),
    ],

    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: 'http://your-backend-api.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },
    build: {
      target: 'esnext', 
      minify: 'esbuild', 
      reportCompressedSize: false, 
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              if (id.includes('echarts')) return 'vendor-charts'; 
              return 'vendor'; 
            }
          },
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
        }
      }
    },
	resolve: {
        conditions: ['browser', 'development'],
         alias: [
            { find: 'tslib', replacement: 'tslib/tslib.es6.js' }
        ]
    },
    test: {
      include: ['src/**/*.{test,spec}.{js,ts}'],
      environment: 'jsdom',
      globals: true,
	  alias: [
      	{ find: /^svelte$/, replacement: 'svelte/internal/client' }
    	],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html'],
        thresholds: {
          lines: 80, 
          functions: 80,
          branches: 80,
          statements: 80
        }
      }
    }
  };
});
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  build: {
    copyPublicDir: !isSsrBuild,
    optimizeDeps: { exclude: ['rust-wasm-lib'] },
    server: { fs: { allow: ['..'] } },
  },
}))

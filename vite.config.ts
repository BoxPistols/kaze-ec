/// <reference types="vitest/config" />
import path from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3010,
  },
  // 遅延ロードのフォールバックだけが使う部品。dev の初回表示中に依存の
  // 再最適化が走ると React が二重に読まれるため、先に最適化対象へ入れる
  optimizeDeps: {
    include: ['@mui/material/Skeleton'],
  },
  test: {
    globals: true,
    environment: 'node',
  },
})

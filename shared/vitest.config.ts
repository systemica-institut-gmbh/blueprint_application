import { defineConfig } from 'vitest/config'
import path from 'path'
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: [path.resolve(__dirname, '__tests__/setup.ts')],
    reporters: ['junit'],
    outputFile: './__tests__/results/junit.xml', 
    include: [
     './__tests__/unit/**/*.{test,spec}.{ts,tsx}',
  './__tests__/integration/**/*.{test,spec}.{ts,tsx}'
    ],
    exclude: [
      'node_modules',
      'dist',
      '.idea',
      '.git',
      '.cache'
    ],
    alias: {
      '@blueprint': path.resolve(__dirname, './blueprint'),
      '@blueprint/shared': path.resolve(__dirname, './blueprint/shared'),
      '@blueprint/backend': path.resolve(__dirname, './blueprint/backend'),
      '@shared': path.resolve(__dirname, './shared'),
      '@backend': path.resolve(__dirname, './backend')
    }
  }
})
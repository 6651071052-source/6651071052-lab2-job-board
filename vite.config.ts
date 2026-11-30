import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/6651071052-lab2-job-board/',
  plugins: [react()],
  test: { environment: 'jsdom' },
});
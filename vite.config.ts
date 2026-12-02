import { defineConfig } from 'vite';

export default defineConfig({
  build: { target: ['safari15.4', 'ios15.4', 'chrome91', 'edge91', 'firefox90'] },
});

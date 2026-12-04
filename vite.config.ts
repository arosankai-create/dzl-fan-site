import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages では https://<user>.github.io/<リポジトリ名>/ で公開される。
// リポジトリ名が決まったら、ビルド時に VITE_BASE=/<リポジトリ名>/ を指定する。
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
});

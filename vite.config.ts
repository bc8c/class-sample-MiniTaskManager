import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 상위 디렉터리의 PostCSS 설정을 가져오지 않도록 여기서 닫는다.
  css: { postcss: {} },
});

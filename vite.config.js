import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 상대 경로로 빌드해 어느 주소에 올려도 이미지와 스크립트가 열립니다.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { assetsInlineLimit: 0, modulePreload: false },
});

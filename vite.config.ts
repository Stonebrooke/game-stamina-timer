/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tauri 期望的开发端口与构建约定
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  // 本机沙箱拦截目录删除（safe-delete 钩子），emptyOutDir 会触发 rmSync(dist) 失败；
  // 关闭后构建产物带哈希，旧文件残留无害。清理用「mv dist 备份目录」而非删除。
  build: {
    emptyOutDir: false,
  },
  server: {
    // 显式绑定 IPv4 回环：vite 默认 host=localhost，在本机被解析成 ::1 时只会监听
    // [::1]:1420（netstat 里看不到 0.0.0.0 / 127.0.0.1），而 WebView2 打开 devUrl 的
    // http://localhost:1420 可能走 127.0.0.1，两者不一致时页面会报 ERR_CONNECTION_REFUSED。
    // 绑 127.0.0.1 而不是 0.0.0.0/true：仅本机可访问，不把 dev server 暴露到局域网。
    host: "127.0.0.1",
    port: 1420,
    strictPort: true,
    watch: {
      ignored: ["**/src-tauri/**"],
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});

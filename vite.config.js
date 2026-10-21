import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // fixed port so it never collides with the other projects (ReScript uses 5173)
  server: { port: 5180, strictPort: true },
});

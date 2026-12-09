import { defineConfig } from "vite";

// Lets the app be opened through an ngrok tunnel. The leading dot allows any *.ngrok-free.dev
// address; without it Vite answers other hostnames with "Blocked request".
const allowedHosts = [".ngrok-free.dev", ".ngrok-free.app", ".ngrok.app"];

export default defineConfig({
  server: { allowedHosts },
  preview: { allowedHosts }
});

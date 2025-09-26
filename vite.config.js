import { defineConfig } from 'vite';
import { ripple } from 'vite-plugin-ripple';
import tailwindcss from '@tailwindcss/vite';
import path from "path";

console.log(path.resolve(__dirname, "./src/"));
export default defineConfig({
	plugins: [ripple(), tailwindcss()],
	resolve: {
		alias: {
		"@": path.resolve(__dirname, "./src/"),
		},
	},
	server: {
		port: 3000
	}
});

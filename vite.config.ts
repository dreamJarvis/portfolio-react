import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// The site is served from https://dreamjarvis.github.io/portfolio-react/,
// so every asset URL needs the repository name as its base path.
export default defineConfig({
	base: "/portfolio-react/",
	plugins: [react()],
	test: {
		environment: "jsdom",
		setupFiles: ["./src/test/setup.ts"],
		css: false,
	},
});

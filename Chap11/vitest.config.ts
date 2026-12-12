import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        globals: true,
        environment: "node",
        fileParallelism: false,
        // Load .env so the JWT secrets exist in unit tests. Values already
        // set (e.g. by dotenv -e .env.test) are not overridden.
        setupFiles: ["dotenv/config"],
    },
});

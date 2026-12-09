import { defineConfig } from "vitest/config"

export default defineConfig({
    test: {
        bail: 2,
        environment: "node",
        include: ["src/**/*.{test,spec}.ts"],
        exclude: ["dist/**", "node_modules/**"],
    },
})

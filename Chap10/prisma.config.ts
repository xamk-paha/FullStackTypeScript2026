import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
        // The book configures the seed in package.json ("prisma": { "seed" }).
        // Prisma 7 reads it from here instead, so it is set in both places.
        seed: "tsx prisma/seed.ts",
    },
    datasource: {
        url: process.env.DATABASE_URL!,
    },
});

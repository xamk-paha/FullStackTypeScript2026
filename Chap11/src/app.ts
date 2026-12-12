import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { prisma } from "./db.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";
import postRouter from "./routes/postRoutes.js";
import transactionRouter from "./routes/transactionRoutes.js";
import { apiLimiter, authLimiter } from "./middleware/rateLimiters.js";
import {
    prismaErrorHandler,
    generalErrorHandler,
} from "./middleware/errorHandler.js";

export const app = express();

// 1. Security headers (first, applies to all responses)
app.use(helmet());

// 2. Rate limiting (before parsing, reject early)
app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api/auth/refresh", authLimiter);

// 3. Body parsing (with size limit)
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// 4. Routes (each router defines full paths; auth is applied per route)
app.use(authRouter);
app.use(userRouter);
app.use(postRouter);
app.use(transactionRouter);

// 5. Error handling (last)
app.use(prismaErrorHandler);
app.use(generalErrorHandler);

if (process.env.NODE_ENV !== "test") {
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
        console.log(`Express server running on port ${PORT}`);
    });
}

process.on("SIGINT", async () => {
    await prisma.$disconnect();
    process.exit(0);
});

// Chapter 11's tests use a default import (import app from '../app.js');
// Chapter 10's use the named export. Both are provided.
export default app;

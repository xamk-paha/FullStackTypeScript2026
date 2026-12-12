// The book uses the default import; express-rate-limit now prefers the named one.
import { rateLimit } from 'express-rate-limit';

// General limiter: 100 requests per 15-minute window for all API routes.
export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
});

// Strict limiter for login, register and refresh: 5 failed attempts
// per 15-minute window. Successful requests are not counted.
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
});

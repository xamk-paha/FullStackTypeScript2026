import { Router, Request, Response } from "express";
import { prisma } from "../db.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";

const router = Router();

// Users are now created through POST /api/auth/register (Chapter 11),
// which hashes the password. The Chapter 10 POST /api/v1/users route
// is removed because a user can no longer be created without one.

// GET own profile (any authenticated user). Defined before /:id so
// "me" is not matched as an id.
router.get("/api/v1/users/me", authenticate,
    async (req: Request, res: Response) => {
        const user = await prisma.user.findUniqueOrThrow({
            where: { id: req.user!.id },
            include: { profile: true },
        });
        res.status(200).json(user);
    }
);

// PUT update own account (any authenticated user). Role is not
// accepted here: users cannot promote themselves.
router.put("/api/v1/users/me", authenticate,
    async (req: Request, res: Response) => {
        const { username, email } = req.body;
        const user = await prisma.user.update({
            where: { id: req.user!.id },
            data: { username, email },
        });
        res.status(200).json(user);
    }
);

// GET all users (admin only)
router.get("/api/v1/users", authenticate, authorize("ADMIN"),
    async (req: Request, res: Response) => {
        const users = await prisma.user.findMany({
            include: {
                profile: true,
                _count: { select: { posts: true } },
            },
        });
        res.status(200).json(users);
    }
);

// GET single user by id (full detail)
router.get("/api/v1/users/:id", authenticate,
    async (req: Request, res: Response) => {
        const user = await prisma.user.findUnique({
            where: { id: Number(req.params.id) },
            include: {
                profile: true,
                posts: {
                    orderBy: { createdAt: "desc" },
                    include: {
                        categories: true,
                    },
                },
            },
        });
        if (!user) {
            res.status(404).json({ error: "User not found" });
            return;
        }
        res.status(200).json(user);
    }
);

// PUT update any user, including role (admin only)
router.put("/api/v1/users/:id", authenticate, authorize("ADMIN"),
    async (req: Request, res: Response) => {
        const { username, email, role } = req.body;
        const user = await prisma.user.update({
            where: { id: Number(req.params.id) },
            data: { username, email, role },
        });
        res.status(200).json(user);
    }
);

// PUT create or update user profile (owner or admin)
router.put("/api/v1/users/:id/profile", authenticate,
    async (req: Request, res: Response) => {
        const userId = Number(req.params.id);
        if (userId !== req.user!.id && req.user!.role !== "ADMIN") {
            res.status(403).json({ error: "FORBIDDEN" });
            return;
        }
        const { bio, avatar } = req.body;
        const profile = await prisma.profile.upsert({
            where: { userId },
            update: { bio, avatar },
            create: { bio, avatar, userId },
        });
        res.status(200).json(profile);
    }
);

// DELETE user (admin only; cascades to profile, posts and tokens)
router.delete("/api/v1/users/:id", authenticate, authorize("ADMIN"),
    async (req: Request, res: Response) => {
        await prisma.user.delete({
            where: { id: Number(req.params.id) },
        });
        res.status(204).send();
    }
);

export default router;

import express from "express";
const router = express.Router();

const routes = [
  { id: 1, name: "Route A: Highway → Zone 1", safe: true },
  { id: 2, name: "Route B: City Road → Zone 2", safe: false },
  { id: 3, name: "Route C: Bypass → Zone 3", safe: true },
];

// ✅ Return only safe routes (directly on /api/logistics)
router.get("/", (_req, res) => {
  const safeRoutes = routes.filter(r => r.safe);
  res.json({ safeRoutes });
});

export default router;

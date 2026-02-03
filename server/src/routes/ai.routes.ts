import { Router } from "express";
import { analyzeIssue, translateDescription } from "../controllers/ai.controller";
import { verifyJWT } from "../middleware/auth.middleware";
import { upload } from "../middleware/multer.middleware";

const router = Router();

// Secure all AI routes
router.use(verifyJWT);

// POST /api/v1/ai/analyze - Upload image to get analysis
router.post("/analyze", upload.single("image"), analyzeIssue);

// POST /api/v1/ai/translate - Translate text
router.post("/translate", translateDescription);

export default router;

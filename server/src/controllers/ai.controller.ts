import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/ApiResponse";
import { analyzeIssueImage, translateText } from "../services/ai.service";
import fs from "fs";

const analyzeIssue = asyncHandler(async (req: Request, res: Response) => {
    // Check if file exists
    if (!req.file) {
        throw new ApiError(400, "Image file is required for analysis");
    }

    try {
        const analysis = await analyzeIssueImage(req.file.path);

        // Cleanup: delete temp file locally if needed, but we might want to keep it if we upload to cloud later.
        // For now, let's assume we proceed to report submission or user confirmation.
        // Actually, for analysis only, we should delete it after analysis to save space.
        // But if the user accepts it, they will re-upload or we need to handle that. 
        // Simplest flow: User uploads -> We analyze -> We delete -> User fills form (re-uploads image or we return data).
        // Let's delete the local temp file after analysis.
        fs.unlinkSync(req.file.path);

        return res.status(200).json(
            new ApiResponse(200, analysis, "Image analyzed successfully")
        );
    } catch (error: any) {
        // Cleanup on error
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        throw new ApiError(500, error.message || "AI Analysis Failed");
    }
});

const translateDescription = asyncHandler(async (req: Request, res: Response) => {
    const { text, targetLang } = req.body;

    if (!text) throw new ApiError(400, "Text is required");

    const translated = await translateText(text, targetLang || "Hindi");

    return res.status(200).json(
        new ApiResponse(200, { translated }, "Translation successful")
    );
});

export { analyzeIssue, translateDescription };

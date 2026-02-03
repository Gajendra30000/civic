import { Router } from 'express';
import { Comment } from '../models/comment.model';
import { verifyJWT } from '../middleware/auth.middleware';

const router = Router();

// Add a comment to an issue
router.post('/:issueId', verifyJWT, async (req: any, res) => {
    try {
        const { content } = req.body;
        const { issueId } = req.params;

        if (!content) {
            return res.status(400).json({ message: "Content is required" });
        }

        const comment = await Comment.create({
            content,
            issue: issueId,
            author: req.user._id
        });

        // Populate author details for immediate display
        await comment.populate('author', 'fullName');

        return res.status(201).json({
            message: "Comment added successfully",
            data: comment
        });
    } catch (error) {
        console.error("Error adding comment:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

// Get comments for an issue
router.get('/:issueId', async (req, res) => {
    try {
        const { issueId } = req.params;

        const comments = await Comment.find({ issue: issueId })
            .populate('author', 'fullName')
            .sort({ createdAt: -1 }); // Newest first

        return res.status(200).json({
            message: "Comments fetched successfully",
            data: comments
        });
    } catch (error) {
        console.error("Error fetching comments:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

export default router;

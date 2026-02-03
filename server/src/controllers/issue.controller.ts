import { Request, Response } from "express";
import { Issue } from "../models/issue.model";
import { User } from "../models/user.model";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/ApiResponse";
import { asyncHandler } from "../utils/asyncHandler";
import { uploadOnCloudinary } from "../utils/cloudinary";

const createIssue = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, issueType, location } = req.body;

    if (!title || !description || !issueType || !location) {
        throw new ApiError(400, "All fields are required");
    }

    const parsedLocation = typeof location === 'string' ? JSON.parse(location) : location;

    const files = req.files as Express.Multer.File[];
    const mediaUrls: string[] = [];

    console.log('📁 Files received:', files?.length || 0);

    if (files && files.length > 0) {
        for (const file of files) {
            console.log('⬆️ Uploading file:', file.originalname, 'Path:', file.path);
            const uploadResult = await uploadOnCloudinary(file.path);
            if (uploadResult) {
                console.log('✅ Upload successful:', uploadResult.url);
                mediaUrls.push(uploadResult.url);
            } else {
                console.log('❌ Upload failed for:', file.originalname);
            }
        }
    }

    console.log('📸 Final media URLs:', mediaUrls);

    const issue = await Issue.create({
        title,
        description,
        issueType,
        location: parsedLocation,
        reporter: req.user?._id,
        media: mediaUrls,
        timeline: [{
            status: "Submitted",
            description: "Issue reported by citizen",
            timestamp: new Date()
        }]
    });

    return res.status(201).json(
        new ApiResponse(201, issue, "Issue reported successfully")
    );
});

const getAllIssues = asyncHandler(async (req: Request, res: Response) => {
    const { status, type, search, district } = req.query;

    const query: any = {};

    // 🔒 Security: Filter by Department for Admins (not Superadmins)
    if (req.user?.role === 'admin' && req.user?.department) {
        const dept = req.user.department;
        // Simple manual mapping for now (should be in a config/constant)
        const deptMap: Record<string, string[]> = {
            'Roads & Transport': ['Pothole', 'Broken Streetlight'],
            'Sanitation': ['Garbage Issue'],
            'Water Works': ['Water Supply'],
            'Police/Safety': ['Public Safety', 'Other']
        };

        const allowedTypes = deptMap[dept];
        if (allowedTypes) {
            query.issueType = { $in: allowedTypes };
        }
    }

    if (status) query.status = status;
    if (type) query.issueType = type; // Query param can refined further if needed
    if (district) query["location.district"] = district;
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ];
    }

    const issues = await Issue.find(query)
        .populate("reporter", "fullName email role isActive")
        .sort({ createdAt: -1 });

    return res.status(200).json(
        new ApiResponse(200, issues, "Issues fetched successfully")
    );
});

const toggleUpvote = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;
    const userId = req.user?._id;

    const issue = await Issue.findById(issueId);
    if (!issue) throw new ApiError(404, "Issue not found");

    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, "User not found");

    const upvoteIndex = issue.upvotedBy.indexOf(userId as any);

    if (upvoteIndex === -1) {
        // Upvote
        issue.upvotedBy.push(userId as any);
        issue.upvotes += 1;
        user.upvotedIssues.push(issueId as any);
    } else {
        // Remove upvote
        issue.upvotedBy.splice(upvoteIndex, 1);
        issue.upvotes -= 1;
        const userUpvoteIndex = user.upvotedIssues.indexOf(issueId as any);
        if (userUpvoteIndex > -1) user.upvotedIssues.splice(userUpvoteIndex, 1);
    }

    await issue.save();
    await user.save();

    return res.status(200).json(
        new ApiResponse(200, { upvotes: issue.upvotes }, "Upvote toggled successfully")
    );
});

const updateIssueStatus = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;
    const { status, description, assignedTo, department } = req.body;

    if (req.user?.role !== 'admin') {
        throw new ApiError(403, "Only admins can update status");
    }

    const validStatuses = ["Submitted", "Acknowledged", "Assigned", "In Progress", "Resolved", "Rejected"];
    if (!validStatuses.includes(status)) {
        throw new ApiError(400, "Invalid status");
    }

    const issue = await Issue.findById(issueId);
    if (!issue) throw new ApiError(404, "Issue not found");

    issue.status = status;
    issue.timeline.push({
        status,
        timestamp: new Date(),
        description: description || `Status updated to ${status}`,
        assignedTo,
        department
    });

    await issue.save();

    return res.status(200).json(
        new ApiResponse(200, issue, "Issue status updated successfully")
    );
});

const getIssueById = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;
    const issue = await Issue.findById(issueId).populate("reporter", "fullName email role isActive");
    if (!issue) throw new ApiError(404, "Issue not found");

    return res.status(200).json(
        new ApiResponse(200, issue, "Issue fetched successfully")
    );
});

const getMyIssues = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user?._id;
    const issues = await Issue.find({ reporter: userId }).sort({ createdAt: -1 });

    return res.status(200).json(
        new ApiResponse(200, issues, "User issues fetched successfully")
    );
});

// Citizen Verification Loop
const verifyIssue = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;
    const { isVerified, comment } = req.body; // isVerified: boolean (true = "Yes, Fixed", false = "No, still broken")

    const issue = await Issue.findById(issueId);
    if (!issue) throw new ApiError(404, "Issue not found");

    // Only original reporter can verify (for now)
    if (issue.reporter.toString() !== req.user?._id.toString()) {
        throw new ApiError(403, "Only the original reporter can verify this issue");
    }

    if (issue.status !== 'Resolved') {
        throw new ApiError(400, "Can only verify issues that are marked as Resolved");
    }

    if (isVerified) {
        // Confirmed Fixed
        issue.verificationStatus = 'Verified';
        issue.timeline.push({
            status: "Verified",
            timestamp: new Date(),
            description: comment || "Citizen confirmed the issue is fixed. ✅"
        });
    } else {
        // Not Fixed -> Reopen
        issue.status = 'In Progress'; // Revert status
        issue.verificationStatus = 'Reopened';
        issue.reopenCount += 1;
        issue.timeline.push({
            status: "Reopened",
            timestamp: new Date(),
            description: comment || "Citizen reported the issue is NOT fixed. Reopening. ❌"
        });
    }

    await issue.save();

    return res.status(200).json(
        new ApiResponse(200, issue, isVerified ? "Issue verified successfully" : "Issue reopened successfully")
    );
});

// Admin: Delete Issue
const deleteIssue = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;

    if (req.user?.role !== 'admin') {
        throw new ApiError(403, "Require Admin privileges");
    }

    const issue = await Issue.findByIdAndDelete(issueId);

    if (!issue) {
        throw new ApiError(404, "Issue not found");
    }

    return res.status(200).json(
        new ApiResponse(200, {}, "Issue deleted successfully")
    );
});

export { createIssue, getAllIssues, toggleUpvote, updateIssueStatus, getIssueById, getMyIssues, verifyIssue, deleteIssue };

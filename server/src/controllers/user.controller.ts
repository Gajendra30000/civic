import { Request, Response } from "express";
import { User } from "../models/user.model";
import { ApiError } from "../utils/ApiError";
import { ApiResponse } from "../utils/ApiResponse";
import { asyncHandler } from "../utils/asyncHandler";

const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, email, password, role, phoneNumber, department, adminSecret, localArea } = req.body;

    if (!fullName || !email || !password) {
        throw new ApiError(400, "FullName, email and password are required");
    }

    const existedUser = await User.findOne({ email });

    if (existedUser) {
        throw new ApiError(409, "User with email already exists");
    }

    let finalRole = role || 'citizen';

    // Admin authorization & Secret Check
    if (role === 'admin') {
        const trimmedSecret = adminSecret?.trim();
        if (trimmedSecret !== 'CIVIC2026') {
            throw new ApiError(403, "Invalid Admin Secret Code");
        }
    }

    const user = await User.create({
        fullName,
        email,
        password,
        role: finalRole,
        phoneNumber,
        localArea: finalRole === 'citizen' ? localArea : undefined,
        department: finalRole === 'admin' ? department : undefined
    });

    const createdUser = await User.findById(user._id).select("-password");

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    );
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, "User does not exist");
    }

    if (!user.isActive) {
        throw new ApiError(403, "Your account has been banned. Please contact the administrator.");
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials");
    }

    const accessToken = user.generateToken();

    const loggedInUser = await User.findById(user._id).select("-password");

    const options = {
        httpOnly: true,
        secure: true
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .json(
            new ApiResponse(
                200,
                { user: loggedInUser, accessToken },
                "User logged In successfully"
            )
        );
});



const logoutUser = asyncHandler(async (req: Request, res: Response) => {
    return res
        .status(200)
        .clearCookie("accessToken", { httpOnly: true, secure: true })
        .json(new ApiResponse(200, {}, "User logged out successfully"));
});

const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
    return res
        .status(200)
        .json(new ApiResponse(200, req.user, "Current user fetched successfully"));
});

const toggleSaveIssue = asyncHandler(async (req: Request, res: Response) => {
    const { issueId } = req.params;
    const userId = req.user?._id;

    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, "User not found");

    const savedIndex = user.savedReports.indexOf(issueId as any);

    if (savedIndex === -1) {
        user.savedReports.push(issueId as any);
    } else {
        user.savedReports.splice(savedIndex, 1);
    }

    await user.save();

    return res.status(200).json(
        new ApiResponse(200, { saved: savedIndex === -1 }, "Issue save status toggled")
    );
});

const updateProfile = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, phoneNumber, localArea } = req.body;
    const userId = req.user?._id;

    const user = await User.findByIdAndUpdate(
        userId,
        {
            $set: {
                fullName,
                phoneNumber,
                localArea
            }
        },
        { new: true }
    ).select("-password");

    return res.status(200).json(
        new ApiResponse(200, user, "Profile updated successfully")
    );
});

// Admin: Get all users
const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
        throw new ApiError(403, "Require Admin privileges");
    }

    const users = await User.find({
        _id: { $ne: req.user?._id },
        role: { $ne: 'admin' }
    }).select("-password").sort({ createdAt: -1 });

    return res.status(200).json(
        new ApiResponse(200, users, "All users fetched successfully")
    );
});

// Admin: Ban/Unban user
const banUser = asyncHandler(async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
        throw new ApiError(403, "Require Admin privileges");
    }

    const { userId } = req.params;

    // Prevent banning self
    if (userId === req.user?._id.toString()) {
        throw new ApiError(400, "You cannot ban yourself");
    }

    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, "User not found");

    if (user.role === 'admin') {
        throw new ApiError(403, "You cannot ban another admin");
    }

    // Toggle active status
    user.isActive = !user.isActive;
    await user.save();

    return res.status(200).json(
        new ApiResponse(200, { isActive: user.isActive }, `User ${user.isActive ? 'activated' : 'banned'} successfully`)
    );
});

export { registerUser, loginUser, logoutUser, getCurrentUser, toggleSaveIssue, updateProfile, getAllUsers, banUser };

import mongoose, { Schema, Document } from "mongoose";

export interface IIssue extends Document {
    title: string;
    description: string;
    issueType: string;
    status: "Submitted" | "Acknowledged" | "Assigned" | "In Progress" | "Resolved" | "Rejected";
    location: {
        address: string;
        latitude: number;
        longitude: number;
        district: string;
    };
    reporter: mongoose.Types.ObjectId;
    media: string[];
    upvotes: number;
    upvotedBy: mongoose.Types.ObjectId[];
    timeline: {
        status: string;
        timestamp: Date;
        description: string;
        assignedTo?: string;
        department?: string;
    }[];
    verificationStatus: 'Pending' | 'Verified' | 'Reopened'; // New field for Citizen feedback
    reopenCount: number;
}

const issueSchema = new Schema<IIssue>({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    issueType: {
        type: String,
        required: true,
        enum: ["Pothole", "Broken Streetlight", "Garbage Issue", "Water Supply", "Public Safety", "Other"]
    },
    status: {
        type: String,
        enum: ["Submitted", "Acknowledged", "Assigned", "In Progress", "Resolved", "Rejected"],
        default: "Submitted"
    },
    location: {
        address: { type: String, required: true },
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
        district: { type: String, required: true }
    },
    reporter: { type: Schema.Types.ObjectId, ref: "User", required: true },
    media: [{ type: String }],
    upvotes: { type: Number, default: 0 },
    upvotedBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
    timeline: [{
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        description: { type: String, required: true },
        assignedTo: { type: String },
        department: { type: String }
    }],
    verificationStatus: { type: String, enum: ['Pending', 'Verified', 'Reopened'], default: 'Pending' },
    reopenCount: { type: Number, default: 0 }
}, { timestamps: true });

export const Issue = mongoose.model<IIssue>("Issue", issueSchema);

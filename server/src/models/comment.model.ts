import mongoose, { Schema, Document } from "mongoose";

export interface IComment extends Document {
    content: string;
    author: mongoose.Types.ObjectId;
    issue: mongoose.Types.ObjectId;
    createdAt: Date;
}

const commentSchema = new Schema<IComment>({
    content: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    issue: {
        type: Schema.Types.ObjectId,
        ref: "Issue",
        required: true
    }
}, { timestamps: true });

export const Comment = mongoose.model<IComment>("Comment", commentSchema);

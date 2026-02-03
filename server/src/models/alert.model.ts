import mongoose, { Schema, Document } from "mongoose";

export interface IAlert extends Document {
    title: string;
    message: string;
    type: 'info' | 'warning' | 'danger';
    district?: string;
    active: boolean;
    createdAt: Date;
}

const alertSchema = new Schema<IAlert>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    message: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['info', 'warning', 'danger'],
        default: 'info'
    },
    district: {
        type: String,
        trim: true
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export const Alert = mongoose.model<IAlert>("Alert", alertSchema);

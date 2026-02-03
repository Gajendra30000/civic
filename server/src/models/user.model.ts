import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export interface IUser extends Document {
    fullName: string;
    email: string;
    password: string;
    role: "citizen" | "admin";
    phoneNumber?: string;
    localArea?: string;
    department?: string;
    upvotedIssues: mongoose.Types.ObjectId[];
    savedReports: mongoose.Types.ObjectId[];
    isActive: boolean;
    comparePassword(password: string): Promise<boolean>;
    generateToken(): string;
}

const userSchema = new Schema<IUser>({
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["citizen", "admin"], default: "citizen" },
    phoneNumber: { type: String },

    // localArea is required for citizens, optional for admins (who might be city-wide)
    localArea: {
        type: String,
        required: function () { return this.role === 'citizen'; }
    },

    // department is required ONLY for 'admin' (Dept Heads), not superadmin or citizen
    department: {
        type: String,
        required: function () { return this.role === 'admin'; }
    },
    upvotedIssues: [{ type: Schema.Types.ObjectId, ref: "Issue" }],
    savedReports: [{ type: Schema.Types.ObjectId, ref: "Issue" }],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password: string) {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateToken = function () {
    return jwt.sign(
        { id: this._id, role: this.role },
        process.env.JWT_SECRET || "secret",
        { expiresIn: "7d" }
    );
};

export const User = mongoose.model<IUser>("User", userSchema);

import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

export const analyzeIssueImage = async (imagePath: string) => {
    if (!process.env.GOOGLE_API_KEY) {
        throw new Error("GOOGLE_API_KEY is missing in .env");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const imageBuffer = fs.readFileSync(imagePath);
        const base64Image = imageBuffer.toString("base64");

        const prompt = `
        You are an AI assistant for a civic issue reporting app. 
        Analyze this image and identify the civic issue (e.g., Pothole, Garbage, Broken Streetlight, Water Leak, etc.).
        
        Return a strictly valid JSON object (no markdown, no backticks) with:
        - "title": A short, professional title (e.g., "Deep Pothole on Main Road").
        - "description": A detailed technical description of the issue.
        - "issueType": One of ["Roads", "Sanitation", "Lighting", "Water", "Electricity", "Other"].
        - "priority": One of ["Low", "Medium", "High", "Critical"].
        - "estimatedCost": A rough estimate in INR (e.g., "₹5,000 - ₹10,000").
        
        If no civic issue is detected, return null.
        `;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: base64Image,
                    mimeType: "image/jpeg", // Assuming JPEG/PNG
                },
            },
        ]);

        const response = result.response;
        const text = response.text().replace(/```json|```/g, "").trim();
        return JSON.parse(text);

    } catch (error) {
        console.error("AI Analysis Error:", error);
        throw new Error("Failed to analyze image with AI");
    }
};

export const translateText = async (text: string, targetLang: string = "Hindi") => {
    if (!process.env.GOOGLE_API_KEY) return text + " (AI Key Missing)";

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `Translate the following text to ${targetLang}. Return only the translated text, no extra commentary.\n\n"${text}"`;

        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Translation Error:", error);
        return text;
    }
};

export const checkDuplicates = async (newIssue: string, existingIssues: any[]) => {
    if (!process.env.GOOGLE_API_KEY || existingIssues.length === 0) return [];

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        I have a new civic issue report: "${newIssue}".
        
        Here is a list of nearby existing issues:
        ${JSON.stringify(existingIssues.map(i => ({ id: i._id, title: i.title, description: i.description })))}
        
        Identify if the new issue is likely a duplicate of any existing one.
        Return a JSON array of IDs of the matching duplicates. If none, return [].
        Example: ["65b...", "65c..."]
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json|```/g, "").trim();
        return JSON.parse(text);
    } catch (error) {
        console.error("Duplicate Check Error:", error);
        return [];
    }
};

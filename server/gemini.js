import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

// Check API key
if (!process.env.GEMINI_API_KEY) {
    console.warn("WARNING: GEMINI_API_KEY is not set. AI features disabled.");
} else {
    console.log("GEMINI_API_KEY loaded successfully. Length:", process.env.GEMINI_API_KEY.length);
}

// Initialize model safely
let model = null;

if (process.env.GEMINI_API_KEY) {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
}

// Helper JSON parser
const safeParseJSON = (text, fallback) => {
    try {
        const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleaned);
    } catch (e) {
        console.error("JSON Parse Error:", e);
        return fallback;
    }
};

// ========== FUNCTIONS ==========

export const generateFormalLeave = async (reason, studentName, authority) => {
    if (!model) return `Gemini AI unavailable. Fallback letter:\n\nRespected ${authority},\nI request leave due to ${reason}.\n\n${studentName}`;

    try {
        const prompt = `
        Write a formal leave application:
        Student: ${studentName}
        To: ${authority}
        Reason: ${reason}
        Return ONLY the letter.
        `;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return `Respected ${authority}, I request leave due to ${reason}.`;
    }
};

export const estimateFoodPrep = async (items) => {
    if (!model) return "20";

    try {
        const prompt = `Estimate cooking time in minutes for: ${items}. Return only the number.`;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "20";
    }
};

export const summarizeNotes = async (content) => {
    if (!model) return "AI unavailable. Provide longer text.";

    try {
        const prompt = `Summarize academically:\n${content}`;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Summary unavailable.";
    }
};

export const matchProfiles = async (p1, p2) => {
    if (!model) {
        return { matchPercentage: 50, reason: "AI unavailable" };
    }

    try {
        const prompt = `
        Compare two student profiles:
        ${JSON.stringify(p1)}
        ${JSON.stringify(p2)}
        Return ONLY JSON:
        { "matchPercentage": number, "reason": "short explanation" }
        `;
        const result = await model.generateContent(prompt);
        return safeParseJSON(result.response.text(), {
            matchPercentage: 50,
            reason: "Fallback match"
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        return { matchPercentage: 50, reason: "Error occurred" };
    }
};

export const analyzeLeaveReason = async (reason) => {
    if (!model) {
        return {
            urgency: "Low",
            keywords: [],
            sentiment: "Neutral",
            validityScore: 50,
            explanation: "AI unavailable"
        };
    }

    try {
        const prompt = `
        Analyze this reason and return JSON:
        {
            "urgency": "...",
            "keywords": [],
            "sentiment": "...",
            "validityScore": number,
            "explanation": "..."
        }
        Reason: "${reason}"
        `;
        const result = await model.generateContent(prompt);
        return safeParseJSON(result.response.text(), {
            urgency: "Medium",
            keywords: [],
            sentiment: "Neutral",
            validityScore: 60,
            explanation: "Fallback"
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        return {
            urgency: "Low",
            keywords: [],
            sentiment: "Neutral",
            validityScore: 50,
            explanation: "System error"
        };
    }
};

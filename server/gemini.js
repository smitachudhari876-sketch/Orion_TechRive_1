import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

if (!process.env.GEMINI_API_KEY) {
    console.warn("WARNING: GEMINI_API_KEY is not set in server/.env");
} else {
    console.log("GEMINI_API_KEY loaded successfully. Length:", process.env.GEMINI_API_KEY.length);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy_key");
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// Helper to safely parse JSON from AI response
const safeParseJSON = (text, fallback) => {
    try {
        // Remove markdown code blocks if present
        const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleaned);
    } catch (e) {
        console.error("JSON Parse Error:", e);
        return fallback;
    }
};

export const generateFormalLeave = async (reason, studentName, authority) => {
    try {
        const prompt = `
            Task: Write a highly professional and formal leave application.
            Student Name: ${studentName}
            To: ${authority}
            Reason: ${reason}

            Requirements:
            1. Include a clear 'Subject:' line.
            2. Use a formal salutation.
            3. Provide a detailed and respectful body paragraph based on the reason.
            4. Include a formal closing (e.g., 'Yours sincerely,').
            5. Ensure the tone is academic and institutional.
            
            Return ONLY the letter text.
        `;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return `Subject: Formal Leave Application\n\nRespected ${authority},\n\nI am writing to formally request leave due to ${reason}. I assure you that my academic responsibilities will not be hindered. \n\nYours sincerely,\n${studentName}`;
    }
};

export const estimateFoodPrep = async (items) => {
    try {
        const prompt = `Estimate the preparation time in minutes for the following food items: ${items}. Return ONLY the number (e.g., "15").`;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "20";
    }
};

export const summarizeNotes = async (content) => {
    if (!content || content.length < 5) return "Study note content is too short to generate a meaningful summary.";

    // Check if it's just the document placeholder
    if (content.includes("Neural analysis pending protocol initialization")) {
        return "This document is still being indexed by the system. Please upload the text content directly or wait for the background neural process to complete.";
    }

    try {
        const prompt = `Synthesize the following academic content into a concise, professional summary that highlights key concepts:\n\n${content}`;
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Gemini Critical Error:", error);
        if (error.status === 429) {
            return "Server is currently experiencing high synaptic traffic (Quota Limit). Please retry in 30 seconds.";
        }
        return "The AI engine encountered an unexpected interruption. Please ensure your notes are in text format and try again.";
    }
};

export const matchProfiles = async (p1, p2) => {
    try {
        const prompt = `
Analyze the collaboration potential between these two student profiles:
Profile 1: ${JSON.stringify(p1)}
Profile 2: ${JSON.stringify(p2)}

Return ONLY a JSON object:
{
  "matchPercentage": 0-100,
  "reason": "short explanation of why they match, mentioning specific shared skills or goals"
}
`;
        const result = await model.generateContent(prompt);
        return safeParseJSON(result.response.text(), {
            matchPercentage: 50,
            reason: "General matching based on academic profiles."
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        return {
            matchPercentage: 50,
            reason: "Matching service temporarily limited."
        };
    }
};

export const analyzeLeaveReason = async (reason) => {
    try {
        const prompt = `
Analyze the following leave reason and return ONLY a JSON object with these keys:
{
  "urgency": "Low/Medium/High",
  "keywords": ["word1", "word2"],
  "sentiment": "Positive/Neutral/Negative",
  "validityScore": 0-100,
  "explanation": "short text"
}

Reason: "${reason}"
`;

        const result = await model.generateContent(prompt);
        return safeParseJSON(result.response.text(), {
            urgency: "Medium",
            keywords: [],
            sentiment: "Neutral",
            validityScore: 60,
            explanation: "Analysis fallback"
        });
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        return {
            urgency: "Low",
            keywords: [],
            sentiment: "Neutral",
            validityScore: 50,
            explanation: "System error"
        };
    }
};

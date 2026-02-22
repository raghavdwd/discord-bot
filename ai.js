import { OpenAI } from "openai/client.js";
import dotenv from "dotenv";

dotenv.config({quiet: true});

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

const messHistory = [
    {
        role: "system",
        content: "You are a helpful assistant for answering questions about programming.",
    }
];

export async function generateResponse(prompt) {
    messHistory.push({
        role: "user",
        content: prompt,
    });
    try {
        const response = await openai.chat.completions.create({
            model: "openrouter/free",
            messages: messHistory,
        });
        return response.choices[0].message.content;
    } catch (error) {
        console.error("Error generating response:", error);
        return "Sorry, I couldn't generate a response.";
    }
}
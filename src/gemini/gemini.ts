import { GoogleGenAI } from "@google/genai";
import { Config } from "../model/config.js";
import * as fs from "fs";

export class GeminiAi {
    private readonly systemPrompt: string;
    private readonly ai: GoogleGenAI;

    constructor(config: Config) {
        this.ai = new GoogleGenAI({apiKey: config.gemini_api_key});
        const promptPath = process.env.PROMPT_PATH ?? './prompts/system.md';
        this.systemPrompt = fs.readFileSync(promptPath, "utf-8");
    }

    async sendMessage(prompt: string) {
        const response = await this.ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: this.systemPrompt,                 // ← system prompt
                responseMimeType: "application/json",           // ← JSON out
                temperature: 0.2,
            },
        });

        return response.text;
    }
}
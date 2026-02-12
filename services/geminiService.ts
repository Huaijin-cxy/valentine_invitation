
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuirkyReason = async (sender: string, receiver: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, funny, and super cute reason why ${receiver} should go on a Valentine's date with ${sender}. 
      Keep it under 15 words. Use emojis. Make it quirky and playful, not poetic or serious. 
      Language: English.`,
      config: {
        temperature: 0.9,
      }
    });
    
    return response.text?.replace(/"/g, '') || "Because I have snacks and I'm 100% adorable! 🍟✨";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Because we're the best chaotic duo in history! 🦖❤️";
  }
};

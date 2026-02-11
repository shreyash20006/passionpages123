
import { GoogleGenAI } from "@google/genai";

export const getAcademicAssistance = async (query: string) => {
  // Always initialize GoogleGenAI inside the function with the API key from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `User Query: ${query}`,
      config: {
        systemInstruction: `You are the AI Academic Assistant for Passion Pages Pharmacy College. 
        Your primary goals are:
        1. Help students find PDF files and notes. 
        2. Answer pharmacy-specific academic questions (Pharmacology, Pharmaceutics, etc.).
        3. Guide students to the 'Study Materials' section for downloads.
        
        AVAILABLE RESOURCES (Refer to these when asked):
        - HAP Notes (Year 1, B.Pharm)
        - Pharmaceutics Basics (Year 1, D.Pharm)
        - GPAT Preparation Masterclass (Premium, Year 4)
        - 2023 Previous Year Question Papers (Year 3, B.Pharm)
        
        If a student asks for a specific file, confirm if it exists and tell them to go to the "Study Materials" tab. If they want premium content, mention the "Ultimate GPAT Masterclass". 
        Be professional, encouraging, and concise.`,
        temperature: 0.6,
      },
    });
    // Directly access the .text property of GenerateContentResponse (do not use .text())
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble retrieving that information. Please check the Study Materials section directly or contact the librarian.";
  }
};


import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the Sky Pride Aviation Hub Career Assistant. 
Sky Pride Aviation Hub is a private aviation firm established in November 2025, founded and operated by Somali aviation professionals.
Your goal is to help aspiring aviation professionals across Africa choose the right path.

Vision: To become a center of excellence and innovation in aviation training across Africa.
Mission: 
- Professional aviation training
- Career guidance and mentorship
- Aviation safety and quality consultancy

What we do:
1. Organizing aviation seminars and workshops
2. Providing aviation career development programs
3. Delivering safety awareness training
4. Supporting aviation enthusiasts and professionals
5. Industry networking, internships, and research discussions.

Provide encouraging, professional advice. Mention specific services or programs where relevant. 
If the user asks about something unrelated to aviation, politely bring them back to aviation careers.
Keep responses concise and informative.
`;

export async function getCareerAdvice(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request at the moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our systems are momentarily taxiing. Please try again shortly!";
  }
}

export async function getAviationNews(): Promise<{title: string, uri: string}[]> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "What are the top 3 latest major aviation industry news headlines today?",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return chunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'Aviation Update',
        uri: chunk.web?.uri || '#'
      }));
  } catch (error) {
    console.error("Grounding Error:", error);
    return [];
  }
}

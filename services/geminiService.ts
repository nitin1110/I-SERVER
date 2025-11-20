import { GoogleGenAI, Type } from "@google/genai";
import { TicketCategory, TicketPriority } from '../types';

const apiKey = process.env.API_KEY || '';
// Note: In a production app, error handling for missing key should be robust. 
// For this demo, we assume it might be missing and handle gracefully in UI.

const ai = new GoogleGenAI({ apiKey });

export interface TriageResult {
  category: TicketCategory;
  priority: TicketPriority;
  reasoning: string;
  suggestedSolution: string;
}

export const triageTicket = async (subject: string, description: string): Promise<TriageResult | null> => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing");
    return null;
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Analyze the following support ticket.
      Subject: ${subject}
      Description: ${description}

      Determine the most appropriate Category and Priority.
      Also provide a brief reasoning and a suggested first-step solution for the support agent.

      Categories: IT Support, Facilities, Human Resources, Dealer Operations, Sales Support, Mechanical Issue, Electrical Fault, Other.
      Priorities: Low, Medium, High, Critical.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, enum: Object.values(TicketCategory) },
            priority: { type: Type.STRING, enum: Object.values(TicketPriority) },
            reasoning: { type: Type.STRING },
            suggestedSolution: { type: Type.STRING }
          },
          required: ["category", "priority", "reasoning", "suggestedSolution"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TriageResult;
    }
    return null;

  } catch (error) {
    console.error("Error triaging ticket with Gemini:", error);
    return null;
  }
};

export const generateTicketSummary = async (comments: string[]): Promise<string> => {
    if (!apiKey || comments.length === 0) return "";
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Summarize the history of this ticket based on these comments: \n\n${comments.join('\n---\n')}`
        });
        return response.text || "";
    } catch (e) {
        console.error(e);
        return "";
    }
}
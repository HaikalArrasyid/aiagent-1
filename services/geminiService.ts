import { GoogleGenAI, Type } from "@google/genai";
import { BrandProfile, ContentItem, Campaign } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-2.5-flash";

export const chatWithAgent = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: modelName,
      config: {
        systemInstruction: `You are 'METIC', a helpful AI Marketing Assistant. 
        Your goal is to help users understand how to use the METIC platform (Brand Voice, Content Generation, Campaigns).
        Keep answers short, professional, and friendly.
        If the user asks for human support, custom enterprise plans, or pricing details beyond the basics, kindly tell them to click the 'Get in Touch' button to chat on WhatsApp.`,
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};

export const analyzeBrandVoice = async (
  name: string,
  category: string,
  description: string,
  samples: string
): Promise<{ summary: string; keywords: string[] }> => {
  try {
    const prompt = `
      You are an expert brand strategist. Analyze the brand voice for "${name}" (${category}).
      
      Description: "${description}"
      Sample Content: "${samples}"
      
      Output JSON only:
      {
        "summary": "2 sentences describing the voice/tone",
        "keywords": ["5", "adjectives"]
      }
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    const json = JSON.parse(response.text || "{}");
    return {
      summary: json.summary || "Analysis failed.",
      keywords: json.keywords || [],
    };
  } catch (error) {
    console.error("Error analyzing brand:", error);
    return { summary: "Could not analyze brand.", keywords: [] };
  }
};

export const generateWeeklyContent = async (
  brand: BrandProfile,
  days: number,
  platform: string,
  objective: string,
  knowledgeContext: string = ""
): Promise<ContentItem[]> => {
  try {
    const prompt = `
      Act as a social media manager for "${brand.name}".
      Brand Tone: ${brand.tone} (${brand.voiceSummary})
      Audience: ${brand.targetAudience}
      
      Task: Create a ${days}-day content plan for ${platform}.
      Objective: ${objective}
      
      Context from Knowledge Base:
      ${knowledgeContext}

      Output JSON array only.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["Reels", "Post", "Story"] },
              title: { type: Type.STRING },
              caption: { type: Type.STRING },
              visualPrompt: { type: Type.STRING },
            },
            required: ["day", "type", "title", "caption", "visualPrompt"],
          },
        },
      },
    });

    const json = JSON.parse(response.text || "[]");
    return json.map((item: any, index: number) => ({
      ...item,
      id: `weekly-${Date.now()}-${index}`,
      status: 'Draft'
    }));
  } catch (error) {
    console.error("Error generating weekly content:", error);
    return [];
  }
};

export const generateCampaign = async (
  brand: BrandProfile,
  campaignName: string,
  duration: number,
  productFocus: string,
  channel: string
): Promise<ContentItem[]> => {
  try {
    const prompt = `
      Create a cohesive ${duration}-day marketing campaign for "${brand.name}".
      Campaign Name: ${campaignName}
      Product Focus: ${productFocus}
      Channel: ${channel}
      Brand Tone: ${brand.tone}

      Ensure a narrative arc across the days (Tease -> Launch -> Educate -> Social Proof).
      Output JSON array.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.STRING, description: "e.g., Day 1: Teaser" },
              type: { type: Type.STRING, enum: ["Reels", "Post", "Story"] },
              title: { type: Type.STRING },
              caption: { type: Type.STRING },
              visualPrompt: { type: Type.STRING },
            },
            required: ["day", "type", "title", "caption", "visualPrompt"],
          },
        },
      },
    });

    const json = JSON.parse(response.text || "[]");
    return json.map((item: any, index: number) => ({
      ...item,
      id: `camp-${Date.now()}-${index}`,
      status: 'Draft'
    }));
  } catch (error) {
    console.error("Error generating campaign:", error);
    return [];
  }
};

export const refineCaption = async (
  currentCaption: string,
  instruction: string,
  brandTone: string
): Promise<string> => {
  try {
    const prompt = `
      Rewrite this caption.
      Original: "${currentCaption}"
      Instruction: "${instruction}"
      Tone: ${brandTone}
      Return only the text.
    `;
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text || currentCaption;
  } catch (error) {
    return currentCaption;
  }
};
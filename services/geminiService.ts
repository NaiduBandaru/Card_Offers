
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const normalizeOfferText = async (rawText: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Normalize the following credit card offer text into structured JSON. 
      Input: "${rawText}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            merchant: { type: Type.STRING },
            discount_type: { type: Type.STRING, enum: ['percent', 'flat', 'points', 'none'] },
            value: { type: Type.NUMBER },
            cap: { type: Type.NUMBER },
            min_spend: { type: Type.NUMBER },
            category: { type: Type.STRING },
            expiry: { type: Type.STRING }
          },
          required: ['merchant', 'discount_type', 'value']
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Normalization Error:", error);
    return null;
  }
};

export const identifyCardFromNumber = async (cardNumber: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Identify the Indian bank and specific card variant from this card number (focusing on BIN/IIN).
      Card Number: "${cardNumber}"
      Return the closest matching card ID from this list: hdfc-regalia, hdfc-millennia, sbi-cashback, icici-amazon, axis-ace.
      If no certain match, return null.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cardId: { type: Type.STRING, nullable: true },
            bankName: { type: Type.STRING },
            cardVariant: { type: Type.STRING },
            confidence: { type: Type.NUMBER }
          },
          required: ['bankName', 'cardVariant']
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Card Identification Error:", error);
    return null;
  }
};

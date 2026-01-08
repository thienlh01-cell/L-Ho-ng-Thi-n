
import { GoogleGenAI } from "@google/genai";

export const generateCarouselContent = async (apiKey: string, prompt: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const systemInstruction = `You are a social media carousel content expert. 
  Create engaging, viral carousel content based on the user's topic.
  RULES:
  1. Each slide MUST start with a "#" character.
  2. Do not use bold (**) or italics (*) markers.
  3. Create 5-7 slides.
  4. Use professional yet conversational tone.
  5. Language: Use the language of the prompt (default Vietnamese if unclear).
  6. Return ONLY the content, no explanations.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: systemInstruction + "\n\nTOPIC: " + prompt,
  });

  return response.text;
};

export const optimizeContent = async (apiKey: string, content: string) => {
  const ai = new GoogleGenAI({ apiKey });
  const systemInstruction = `You are a content editor. Rewrite the following carousel content to be more impactful, concise, and professional. 
  Keep the same slide structure (lines starting with #).
  Fix any grammar or spelling issues.
  Do not use markdown bold/italics.
  Return only the updated content.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: systemInstruction + "\n\nCONTENT:\n" + content,
  });

  return response.text;
};

export const generateBackgroundImage = async (apiKey: string, prompt: string) => {
  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: prompt + ". Abstract background, high quality, professional artistic style, no text, no people, suitable for a social media post background." }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image data found in response");
};

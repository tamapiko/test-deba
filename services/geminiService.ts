
import { GoogleGenAI, Type } from "@google/genai";
import type { SleepReportData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSleepReport = async (pokemonName: string, sleepDuration: string): Promise<Omit<SleepReportData, 'pokemonName' | 'pokemonImageUrl'>> => {
  const prompt = `
    あなたはポケモンの世界の睡眠研究者です。
    ユーザーは${sleepDuration}眠りました。
    その間に、野生の「${pokemonName}」がユーザーの近くで眠っていました。
    この状況について、以下のJSON形式で、楽しくて心温まる睡眠レポートを作成してください。
    - title: レポートのタイトル。例：「${pokemonName}との安らかな夜」
    - description: ユーザーと${pokemonName}がどのように一緒に眠っていたかの創造的で短い物語。
    - sleepTip: ${pokemonName}にちなんだ、ユニークで役立つ睡眠のヒント。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "レポートのタイトル" },
            description: { type: Type.STRING, description: "ポケモンとの睡眠の様子の物語" },
            sleepTip: { type: Type.STRING, description: "ポケモンにちなんだ睡眠のヒント" },
          },
          required: ["title", "description", "sleepTip"],
        },
      },
    });

    const jsonText = response.text.trim();
    // Sometimes the API might return markdown with ```json ... ```, so we strip it.
    const cleanJsonText = jsonText.replace(/^```json\n|```$/g, '');
    const parsed = JSON.parse(cleanJsonText);
    
    // Validate the parsed object has the expected keys.
    if (parsed.title && parsed.description && parsed.sleepTip) {
      return parsed;
    } else {
      throw new Error("Generated JSON is missing required fields.");
    }

  } catch (error) {
    console.error("Error generating sleep report from Gemini API:", error);
    throw new Error("Failed to generate sleep report.");
  }
};

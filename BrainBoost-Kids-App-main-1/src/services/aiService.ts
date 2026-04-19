import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getMathExplanation = async (num1: number, num2: number, userAnswer: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a friendly AI math tutor for a child. 
      The child was asked: ${num1} + ${num2}. 
      The correct answer is ${num1 + num2}. 
      The child answered ${userAnswer}. 
      Explain simply and encouragingly why the answer is ${num1 + num2}. 
      Use simple words a 7-year-old would understand. Keep it under 30 words.`,
    });
    return response.text;
  } catch (error) {
    console.error('AI explanation error:', error);
    return `Don't worry! ${num1} plus ${num2} is ${num1 + num2}. Let's try another one!`;
  }
};

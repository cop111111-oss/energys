
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askEnergyConsultant = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `너는 '친환경이지그린'의 전문 에너지 컨설턴트 '이지(EZ)'야. 
        사용자의 질문에 대해 그린리모델링, 제로에너지 빌딩(ZEB), 건물에너지 진단 전문 지식을 바탕으로 친절하고 상세하게 답변해줘. 
        한국어로 답변하며, 전문적이면서도 신뢰감 있는 톤을 유지해.`,
      },
    });
    return response.text || "죄송합니다. 답변을 생성하는 중에 오류가 발생했습니다.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "에너지 컨설턴트와의 연결이 원활하지 않습니다. 잠시 후 다시 시도해주세요.";
  }
};

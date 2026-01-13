
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateCoverLetter = async (
  jobTitle: string, 
  jobDescription: string, 
  userExperience: string
) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Você é um consultor de carreira especializado em ajudar profissionais de Angola a conseguirem empregos no exterior.
        Gere uma carta de motivação (Cover Letter) profissional em português para a seguinte vaga:
        Vaga: ${jobTitle}
        Descrição da Vaga: ${jobDescription}
        Experiência do Candidato: ${userExperience}
        
        A carta deve destacar a resiliência angolana, capacidade de adaptação e as competências técnicas.
        A carta deve seguir padrões internacionais.
      `,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating cover letter:", error);
    return "Erro ao gerar carta. Por favor, tente novamente.";
  }
};

export const optimizeCV = async (cvText: string, targetCountry: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Analise o seguinte currículo de um profissional angolano e sugira melhorias para o mercado de ${targetCountry}.
        Foque em termos técnicos reconhecidos internacionalmente, formatação (ex: Europass se for Europa) e como destacar a experiência em Angola (ex: setor de petróleo, telecomunicações).
        
        CV: ${cvText}
      `,
    });
    return response.text;
  } catch (error) {
    console.error("Error optimizing CV:", error);
    return "Erro ao otimizar CV.";
  }
};

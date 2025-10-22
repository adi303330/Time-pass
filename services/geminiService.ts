import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SmartReply } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    relationshipScore: {
      type: Type.INTEGER,
      description: 'A score from 0-100 representing the strength and positivity of the relationship.',
    },
    relationshipType: {
      type: Type.STRING,
      description: 'The most likely relationship type.',
      enum: ['Romantic Interest', 'Close Friend', 'Acquaintance', 'Professional', 'Cold/Distant', 'Conflict'],
    },
    detectedEmotions: {
      type: Type.ARRAY,
      description: 'A list of 3-5 key emotions or tones detected in the conversation.',
      items: { type: Type.STRING },
    },
    observations: {
      type: Type.ARRAY,
      description: '3-5 specific, insightful observations about the conversation dynamics (e.g., "One person asks most of the questions," "Emoji use is frequent and positive.").',
      items: { type: Type.STRING },
    },
    actionableAdvice: {
      type: Type.STRING,
      description: 'A concise, 2-3 sentence piece of advice for the user on how to proceed in the conversation.',
    },
  },
  required: ['relationshipScore', 'relationshipType', 'detectedEmotions', 'observations', 'actionableAdvice'],
};

const repliesSchema = {
    type: Type.ARRAY,
    description: "Generate exactly 5 contextual response options.",
    items: {
        type: Type.OBJECT,
        properties: {
            text: {
                type: Type.STRING,
                description: 'The suggested reply text. Must be natural and conversational for a young adult.'
            },
            style: {
                type: Type.STRING,
                description: 'The tone or style of the reply.',
                enum: ['Flirty', 'Friendly', 'Apologetic', 'Professional', 'Empathetic', 'Humorous', 'Supportive']
            },
            emoji: {
                type: Type.STRING,
                description: 'A single, relevant emoji for the reply.'
            }
        },
        required: ['text', 'style', 'emoji']
    }
};

export const analyzeConversation = async (conversation: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following conversation and provide a detailed breakdown of its vibe. The target audience for this analysis is a Gen Z user (18-25 years old). The output must be in JSON format. Conversation:\n\n${conversation}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
      },
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);
    
    // Basic validation
    if (
        typeof result.relationshipScore !== 'number' ||
        !analysisSchema.properties.relationshipType.enum.includes(result.relationshipType) ||
        !Array.isArray(result.detectedEmotions) ||
        !Array.isArray(result.observations) ||
        typeof result.actionableAdvice !== 'string'
    ) {
        throw new Error("Invalid JSON structure received from API.");
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error analyzing conversation:", error);
    throw new Error("Failed to analyze the conversation. The AI might be busy, please try again.");
  }
};


export const generateReplies = async (conversation: string, analysis: AnalysisResult): Promise<SmartReply[]> => {
    try {
        const prompt = `Based on the following conversation and its analysis, generate exactly 5 smart replies. The user wants to respond to the last message in the conversation. The replies should match the tone and context.
        
        **Conversation:**
        ${conversation}
        
        **Analysis:**
        - Relationship: ${analysis.relationshipType} (${analysis.relationshipScore}/100)
        - Vibe: ${analysis.detectedEmotions.join(', ')}
        
        Generate replies that are natural, conversational, and appropriate for a young adult (18-25). The output must be a JSON array of exactly 5 reply objects.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: repliesSchema,
            },
        });

        const jsonString = response.text;
        const result = JSON.parse(jsonString);
        
        if (!Array.isArray(result) || result.some(r => !r.text || !r.style || !r.emoji)) {
             throw new Error("Invalid JSON structure for replies received from API.");
        }

        return result as SmartReply[];

    } catch (error) {
        console.error("Error generating replies:", error);
        throw new Error("Failed to generate smart replies. Please try again later.");
    }
};

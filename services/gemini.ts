import { GoogleGenAI, Type } from "@google/genai";
import { Profile, MatchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCompatibility = async (
  userProfile: Profile,
  candidateProfile: Profile
): Promise<MatchResult> => {
  const model = "gemini-2.5-flash";

  const systemInstruction = `
    You are an expert relationship psychologist and matchmaker with decades of experience. 
    Your task is to evaluate the compatibility between two individuals for a serious, long-term relationship.
    Analyze their personalities, values, goals, backgrounds, and habits.
    
    CRITICAL OUTPUTS REQUIRED:
    1. A precise percentage score (0-100).
    2. Actionable advice on how to IMPROVE the relationship.
    3. Specific "Tests" or scenarios (Milestones) they can use to verify if the relationship will work over time.
  `;

  const prompt = `
    Please analyze the compatibility between Person A (The User) and Person B (The Candidate).

    ### Person A (User):
    ${JSON.stringify(userProfile, null, 2)}

    ### Person B (Candidate):
    ${JSON.stringify(candidateProfile, null, 2)}
    
    Evaluate on these specific dimensions:
    1. Emotional Connection & Communication
    2. Shared Values & Beliefs
    3. Lifestyle & Habits Compatibility
    4. Long-term Goals & Future Alignment
    5. Intellectual Compatibility
    6. Family & Background Synergy
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER, description: "Overall compatibility score from 0 to 100" },
          summary: { type: Type.STRING, description: "A 2-3 sentence executive summary of the match." },
          pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of top 3-5 strengths of this match."
          },
          cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of top 3-5 potential challenges or red flags."
          },
          dimensions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                dimension: { type: Type.STRING },
                score: { type: Type.NUMBER, description: "Score 0-100 for this dimension" },
                reasoning: { type: Type.STRING, description: "Brief explanation for this score" }
              }
            }
          },
          longTermPotential: { type: Type.STRING, description: "Assessment of whether this can last 10+ years." },
          advice: { type: Type.STRING, description: "General constructive advice for making this relationship work." },
          improvementTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3-4 Specific, actionable steps the couple can take to improve their relationship probability and dynamics immediately."
          },
          compatibilityTests: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the test (e.g., 'The Travel Stress Test')" },
                description: { type: Type.STRING, description: "Description of a real-world scenario to experience together." },
                whatToLookFor: { type: Type.STRING, description: "Specific signs of success or failure to observe during this test." }
              }
            },
            description: "3 real-world scenarios or milestones to test if the relationship has good long-term probability."
          }
        },
        required: ["overallScore", "summary", "pros", "cons", "dimensions", "longTermPotential", "advice", "improvementTips", "compatibilityTests"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as MatchResult;
};


import { GoogleGenAI, Type } from "@google/genai";
import type { Item, Build, SuggestedCombination } from "../types";

// Fix: Per coding guidelines, initialize GoogleGenAI with process.env.API_KEY directly and assume it's set.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const formatItems = (items: (Item | Build)[]) => {
  return items.map(itemOrBuild => {
    if (Array.isArray(itemOrBuild)) {
      return `Build: [${itemOrBuild.map(i => i.name).join(', ')}]`;
    }
    return `${itemOrBuild.name}: ${itemOrBuild.description} (Stats: ${JSON.stringify(itemOrBuild.stats)})`;
  }).join('\n');
};

export const analyzeBuild = async (playerBuild: Build, allItems: Item[]): Promise<string> => {
  const model = "gemini-2.5-pro";
  
  const prompt = `
You are an expert autobattler game analyst.
Your task is to analyze a player's item build and provide strategic advice.

**Player's Current Build:**
${formatItems(playerBuild)}

**All Available Items:**
${formatItems(allItems)}

**Analysis Request:**
1.  **Strengths:** What are the strong points of the current build? What kind of strategy does it excel at (e.g., burst damage, sustained DPS, tanking)?
2.  **Weaknesses:** What are the weaknesses? What kind of opponent builds would counter this?
3.  **Suggestions:** Based on the available items, suggest one or two items to replace or add to improve the build's synergy and overall power. Explain your reasoning.

Provide a concise, expert analysis.
`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing build with Gemini:", error);
    return "Sorry, I couldn't analyze the build at this moment.";
  }
};

export const generateCommentary = async (battleLog: string[]): Promise<string> => {
  const model = 'gemini-flash-latest';
  const prompt = `
You are a hype, energetic esports commentator for an autobattler game.
Given the following raw battle log, turn it into an exciting, play-by-play commentary.
Be dramatic, use action words, and build up the tension! Announce the winner with flair.

**Battle Log:**
${battleLog.join('\n')}

**Your Commentary:**
`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating commentary with Gemini:", error);
    return "The commentators are on a break, but it was a great fight!";
  }
};

export const suggestCombinations = async (playerBuild: Build, allItems: Item[]): Promise<SuggestedCombination[]> => {
  if (playerBuild.length === 0) return [];

  const model = 'gemini-flash-latest';

  const prompt = `
You are an expert autobattler game strategist. A player has selected the following items: ${playerBuild.map(i => i.name).join(', ')}.

Based on their selection and the full list of available items, suggest up to 3 powerful item combinations that would synergize well.

**All Available Items:**
${formatItems(allItems.filter(item => !playerBuild.some(bItem => bItem.id === item.id)))}

**Request:**
Provide up to 3 item combination suggestions that complete the player's build. For each suggestion:
- Give it a creative name (e.g., "The Unkillable Juggernaut", "Glass Cannon Crit build").
- List the names of the items in the full combination.
- Explain the synergy and why it's a strong combination.

Return the response as a JSON array based on the provided schema.
`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              combinationName: {
                type: Type.STRING,
                description: 'A creative name for the item build combination.',
              },
              itemNames: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: 'The names of the items that make up this combination.',
              },
              synergy: {
                type: Type.STRING,
                description: 'A brief explanation of why these items work well together.',
              },
            },
            required: ['combinationName', 'itemNames', 'synergy'],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    // It's possible for the response to be wrapped in markdown ```json ... ```
    const cleanJson = jsonText.replace(/^```json\s*|```$/g, '');
    return JSON.parse(cleanJson);

  } catch (error) {
    console.error("Error suggesting combinations with Gemini:", error);
    return []; // Return empty array on error
  }
};

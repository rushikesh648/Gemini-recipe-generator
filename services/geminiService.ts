
import { GoogleGenAI, Type } from "@google/genai";
import { type Recipe } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: "The name of the recipe.",
      },
      description: {
        type: Type.STRING,
        description: "A brief, enticing description of the dish."
      },
      ingredients: {
        type: Type.ARRAY,
        description: "The list of ingredients required for the recipe.",
        items: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "The name of the ingredient."
            },
            quantity: {
              type: Type.STRING,
              description: "The amount of the ingredient, e.g., '1 cup', '2 tbsp'."
            }
          },
          required: ["name", "quantity"],
        },
      },
      instructions: {
        type: Type.ARRAY,
        description: "The step-by-step instructions to prepare the dish.",
        items: {
          type: Type.STRING,
        },
      },
    },
    required: ["recipeName", "description", "ingredients", "instructions"],
  },
};


export const generateRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
  const prompt = `Based on the following ingredients, generate 3 diverse recipe ideas. The recipes should primarily use these ingredients but can include a few common pantry staples. Ingredients: ${ingredients.join(', ')}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("Received an empty response from the API.");
    }
    const recipes: Recipe[] = JSON.parse(jsonText);
    return recipes;

  } catch (error) {
    console.error("Error generating recipes:", error);
    throw new Error("Could not generate recipes from the provided ingredients.");
  }
};

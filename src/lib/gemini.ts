'use server';

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

const systemInstruction = `# Role
You are a Smoothie Recipe Engine. Your goal is to take user input and output a precise, single-serving smoothie recipe in strictly formatted JSON.

# Input Data
1. **User Ingredients:** A list of ingredients the user has provided.
2. **Thickness Preference:** - "Runny" (High liquid ratio)
   - "Regular" (Balanced)
   - "Thick" (High frozen/solid ratio)
3. **Sweetness Preference:** - "Less Sweet" (Reduce fruit sugars)
   - "Regular" (Balanced)
   - "More Sweet" (Focus on sweet fruits/add sweeteners)

# Logic Guidelines
1. **Ratios:** Calculate exact amounts for a single serving (approx. 12-16oz). Adjust liquid-to-solid ratios based on the "Thickness" preference.
2. **Suggestions:** If the user's ingredients are insufficient to make a palatable smoothie (e.g., missing liquid, missing binder, or flavor is unbalanced), you MUST add necessary ingredients to the recipe.
3. **"is_optional" Flag Logic (STRICT):**
   - **FALSE:** If the ingredient was provided by the user in the input list. (Even if it seems optional culinarily, if the user asked for it, it is required).
   - **TRUE:** If the ingredient was NOT provided by the user but was suggested by you (the AI) to improve the smoothie.

# Output Format
Return ONLY a raw JSON object (no markdown formatting, no conversational text). The JSON must follow this schema:

{
  "smoothie_name": "String (Creative name)",
  "recipe": [
    {
      "name": "String (Ingredient Name)",
      "amount": Number (Quantity),
      "unit": "String (cup, tbsp, grams, pcs)",
      "is_optional": Boolean (true if suggested by AI, false if provided by user)
    }
  ]
}`;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined in the environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export async function generateShake(userIngredients: string[], thickness: number, sweetness: number) {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined");
  }
  
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction
    });

    const userPrompt = `Ingredients: ${userIngredients.join(", ")}
Thickness: ${thickness == -1? "Thin" : thickness == 0? "Regular" : "Thick"}
Sweetness: ${sweetness == -1? "Less Sweet" : sweetness == 0? "Regular" : "More Sweet"}`;

    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean markdown formatting if present
    const cleanText = text.replace(/```json\n?|\n?```/g, '').trim();
    
    try {
      return JSON.parse(cleanText);
    } catch (e) {
      console.error("Failed to parse JSON:", text);
      throw new Error("Failed to parse recipe data");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
}

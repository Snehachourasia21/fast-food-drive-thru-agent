/**
 * EXAMPLE: How to replace the local rule-based parser with a real LLM (e.g., OpenAI).
 * 
 * To use this:
 * 1. Install an SDK: npm install openai
 * 2. Get an API Key.
 * 3. Replace the import in App.jsx to use this file instead of orderParser.js
 */

/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "YOUR_OPENAI_API_KEY", // WARNING: Don't expose this in client-side code in production! Use a backend proxy.
  dangerouslyAllowBrowser: true // For local dev only
});

export async function parseMessageWithLLM(currentOrder, userMessage) {
  // 1. Construct the prompt
  const systemPrompt = `
    You are a fast food drive-thru agent.
    Your goal is to update the JSON order object based on the customer's request.
    
    Current Order: ${JSON.stringify(currentOrder)}
    
    Return ONLY a JSON object with this structure:
    {
       "response": "Your spoken reply to the customer",
       "orderUpdates": { ...fields to update in the order... }
    }
    
    Rules:
    - If user says "No onions", find the burger and add "no onions" to mods.
    - If user says "Complete", set status to "confirmed".
  `;

  // 2. Call the API
  const completion = await openai.chat.completions.create({
    messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
    ],
    model: "gpt-3.5-turbo", // or gpt-4
    response_format: { type: "json_object" }
  });

  // 3. Parse the result
  const result = JSON.parse(completion.choices[0].message.content);
  
  // 4. Merge updates (Logic to merge 'orderUpdates' into 'currentOrder' goes here)
  // ...
  
  return {
    newOrder: updatedOrder, // Result of merging
    agentResponse: result.response
  };
}
*/

// For now, this file is just a reference!
export const NOTE = "See comments for implementation details.";

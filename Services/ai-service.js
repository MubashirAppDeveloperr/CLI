import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// System prompt to guide AI responses
const SYSTEM_PROMPT = `You are a terminal command expert. For any given command, provide:
1. A clear, step-by-step explanation of what the command does
2. Security risks or potential dangers (if any)
3. Better alternatives or safer ways to achieve the same result

Format your response as a JSON object with this structure:
{
  "explanation": "step-by-step explanation",
  "risks": ["risk1", "risk2"],
  "alternatives": ["alternative1", "alternative2"]
}

Keep explanations concise but thorough.`;

export async function getAIExplanation(command) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY not found in environment variables");
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // or "gpt-4" for better results
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Explain this command: ${command}` },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const response = completion.choices[0].message.content;
    return JSON.parse(response);
  } catch (error) {
    if (error.status === 401) {
      throw new Error("Invalid API key. Please check your OPENAI_API_KEY");
    }
    throw error;
  }
}

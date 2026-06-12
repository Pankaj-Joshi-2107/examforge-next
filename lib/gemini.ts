const GEMINI_API = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>;
    };
  }>;
}

export async function generateQuestions(
  prompt: string,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not configured');

  const res = await fetch(`${GEMINI_API}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    }),
  });

  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);

  const data: GeminiResponse = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

export function buildQuestionPrompt(
  template: string,
  subject: string,
  difficulty: string,
  count: number = 5,
): string {
  return `Generate ${count} unique exam questions for "${subject}" based on the template: "${template}".
Difficulty: ${difficulty}.
Each question must have: question text, 4 options (A-D), correct answer, explanation.
Output as JSON array with fields: question, options (string[]), correctIndex (0-3), explanation.
Ensure all questions test the same concept with equivalent difficulty but different numerical values and scenarios.`;
}

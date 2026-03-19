import ENV from "@src/common/constants/ENV";
import fetch from "node-fetch";


export interface GenerateAIQuestionsPayload {
    subject: string;
    topic: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    totalQuestions: number;
    marks: number;
    negativeMarks: number;
    optionCount: number;
    language?:"HINDI" | "ENGLISH"
}

function extractJSONArray(text: string) {
    const start = text.indexOf("[");
    const end = text.lastIndexOf("]");

    if (start === -1 || end === -1 || end <= start) {
        throw new Error("No valid JSON array found");
    }

    const sliced = text.slice(start, end + 1);
    return JSON.parse(sliced);
}

function buildQuestionPrompt(payload: GenerateAIQuestionsPayload): string {
    return `
You are an expert exam question creator.

Subject: ${payload.subject}
Topic: ${payload.topic}
Difficulty: ${payload.difficulty}

Generate EXACTLY ${payload.totalQuestions} MCQ questions.

STRICT RULES (must follow):
- Each question must have EXACTLY ${payload.optionCount} options
- Only ONE option must be correct
- Difficulty must strictly match: ${payload.difficulty}
- Include clear explanation
- marks = ${payload.marks}
- negativeMarks = ${payload.negativeMarks}
- language=${payload.language}

CRITICAL:
- Respond ONLY with a valid JSON ARRAY
- NO markdown
- NO extra text
- NO comments

JSON FORMAT (example):
[
  {
    "questionText": "Question here",
    "options": [
      { "text": "Option A", "isCorrect": false },
      { "text": "Option B", "isCorrect": true }
    ],
    "marks": ${payload.marks},
    "negativeMarks": ${payload.negativeMarks},
    "explanation": "Explanation here",
    "language":${payload.language}
  }
]
`;
}

export async function generateQuestionsByAI(
    payload: GenerateAIQuestionsPayload
) {
    const prompt = buildQuestionPrompt(payload);

    const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${ENV.GROK_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content:
                            "You generate exam questions. Output MUST be STRICT VALID JSON only.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                temperature: 0.2,
                max_tokens: 3000,
            }),
        }
    );

    if (!response.ok) {
        const errText = await response.text();
        console.error("GROQ HTTP ERROR:", errText);
        throw new Error("Groq API failed");
    }

    const data: any = await response.json();

    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
        console.error("GROQ RAW RESPONSE:", data);
        throw new Error("Invalid AI response");
    }

    try {
        return extractJSONArray(content);
    } catch (err) {
        console.error("AI NON-JSON OUTPUT:", content);
        throw new Error("AI returned invalid JSON (truncated)");
    }
}
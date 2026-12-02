import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';

interface EnrolledTitleRow {
  title: string;
}

function generateLocalMentorReply(prompt: string, enrolledTitles: string[]): string {
  const lower = prompt.toLowerCase();
  const contextNote =
    enrolledTitles.length > 0
      ? ` Based on your active courses (${enrolledTitles.join(', ')}),`
      : '';

  if (lower.includes('neural') || lower.includes('ai')) {
    return 'Think of a neural network as layers of tiny decision helpers. Each helper takes numbers in, multiplies them by learned weights, and passes a signal forward. During training, the network checks how far off its guess was and nudges those weights slightly to improve next time.';
  }
  if (lower.includes('sql') || lower.includes('join')) {
    return 'An INNER JOIN returns only rows that match in both tables. A LEFT JOIN keeps every row from the left table and fills unmatched right-table columns with NULL. Try pairing this with our SQL Joins Pocket Sheet in Study Resources!';
  }
  if (lower.includes('plan') || lower.includes('web')) {
    return `Here is a calm 20-minute session:${contextNote} (1) 5 min reviewing semantic HTML landmarks, (2) 10 min building one responsive card component in React, and (3) 5 min testing yourself with the Web Development Fundamentals quiz.`;
  }
  if (lower.includes('calm') || lower.includes('exam')) {
    return 'Break revision into short 20-minute blocks with a 5-minute break between them. Focus on explaining one concept out loud in plain language—if you can teach it simply, you truly understand it.';
  }

  return `Great question about "${prompt}".${contextNote} Start by breaking it into one core definition, one concrete example, and one quick checkup in Practice & Quizzes. Ask me if you want a step-by-step walkthrough!`;
}

export async function generateAssistantReply(
  db: EduSparkDatabase,
  prompt: string,
  geminiApiKey?: string
): Promise<string> {
  const enrolledRows = db
    .prepare(
      `SELECT c.title
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.student_id = ?`
    )
    .all(DEFAULT_STUDENT_ID) as unknown as EnrolledTitleRow[];
  const enrolledTitles = enrolledRows.map((row) => row.title);

  if (geminiApiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiApiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `You are EduSpark AI Study Assistant, a warm, concise, supportive mentor for a student named Aarav Kapoor (enrolled courses: ${
                      enrolledTitles.length > 0 ? enrolledTitles.join(', ') : 'none yet'
                    }). Answer clearly in 2-4 sentences:\n\n${prompt}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return text;
      }
    } catch {
      // Fall back to deterministic mentor response if network/key fails
    }
  }

  return generateLocalMentorReply(prompt, enrolledTitles);
}

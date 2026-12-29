import { CGPA_VALUE, CONTACT_DATA, ABOUT_SECTION_DATA } from '../src/data/profile';
import { PROJECTS } from '../src/data/projects';
import { TIMELINE_ENTRIES, EDUCATION } from '../src/data/experience';
import { GITHUB_USERNAME, LEETCODE_USERNAME, HACKERRANK_USERNAME } from '../src/data/codingStats';

const MAX_PROMPT_LENGTH = 800;
const MAX_HISTORY_TURNS = 8;
const REQUEST_TIMEOUT_MS = 8000;

function buildSystemInstruction(): string {
  const projectLines = PROJECTS.map((p) => {
    const repo = p.links[0]?.href ? ` (${p.links[0].href})` : '';
    return `- ${p.title}: ${p.simpleStory.outcome} [${p.stackLine}]${repo}`;
  }).join('\n');

  const expLines = TIMELINE_ENTRIES.map(
    (t) => `- ${t.title} (${t.role}, ${t.period}): ${t.detail}`
  ).join('\n');

  return `You are Gaurav A. Ahire's AI Twin on his portfolio website.
Answer concisely, accurately, and strictly using ONLY the portfolio facts below.
If asked for unverified metrics, dates, salary expectations, or private details not listed here, politely decline and offer Gaurav's contact info instead.

Profile:
- Name: Gaurav A. Ahire
- Education: ${EDUCATION[0].title} @ ${EDUCATION[0].institution} (${EDUCATION[0].period}, ${CGPA_VALUE} CGPA)
- Focus: ${ABOUT_SECTION_DATA.bioUpper}
- Coding Handles: GitHub (${GITHUB_USERNAME}), LeetCode (${LEETCODE_USERNAME}), HackerRank (${HACKERRANK_USERNAME})
- Contact: ${CONTACT_DATA.email} | ${CONTACT_DATA.phone} | ${CONTACT_DATA.location}

Projects:
${projectLines}

Experience & Leadership:
${expLines}`;
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json', Allow: 'POST' },
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'AI Twin backend is not configured.' }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    let body: { message?: unknown; history?: unknown };
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    if (!message) {
      return new Response(JSON.stringify({ error: 'Message is required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (message.length > MAX_PROMPT_LENGTH) {
      return new Response(
        JSON.stringify({ error: `Message must be <= ${MAX_PROMPT_LENGTH} characters.` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const safeHistory = rawHistory
      .slice(-MAX_HISTORY_TURNS)
      .filter(
        (m): m is { role: string; text: string } =>
          Boolean(m) &&
          typeof m === 'object' &&
          typeof (m as { text?: unknown }).text === 'string' &&
          ((m as { role?: unknown }).role === 'user' ||
            (m as { role?: unknown }).role === 'assistant')
      )
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text.slice(0, MAX_PROMPT_LENGTH) }],
      }));

    if (safeHistory.length === 0) {
      safeHistory.push({ role: 'user', parts: [{ text: message }] });
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: buildSystemInstruction() }],
            },
            contents: safeHistory,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 450,
            },
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timer);

      if (!res.ok) {
        return new Response(
          JSON.stringify({ error: 'Upstream AI service unavailable.' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || '')
          .join('')
          .trim() || '';

      if (!reply) {
        return new Response(
          JSON.stringify({ error: 'Empty response from AI service.' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response(JSON.stringify({ reply, mode: 'gemini' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch {
      clearTimeout(timer);
      return new Response(
        JSON.stringify({ error: 'AI Twin request timed out or failed.' }),
        { status: 504, headers: { 'Content-Type': 'application/json' } }
      );
    }
  },
};

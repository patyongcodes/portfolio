import Groq from 'groq-sdk';
import { SYSTEM_PROMPT } from '../src/data/knowledgeBase.js';

const PREFERRED_MODELS = [
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
];

export async function generateChatReply({ message, history = [], apiKey }) {
  if (!apiKey || !apiKey.trim()) {
    return { status: 503, body: { fallback: true, error: 'Server AI key is not configured.' } };
  }

  const trimmedMessage = typeof message === 'string' ? message.trim().slice(0, 1000) : '';
  if (!trimmedMessage) {
    return { status: 400, body: { error: 'Message is required.' } };
  }

  const groq = new Groq({ apiKey: apiKey.trim() });

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-10)
        .filter((msg) => msg && typeof msg.text === 'string' && msg.text.trim())
        .map((msg) => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text.trim().slice(0, 1000),
        }))
    : [];

  const messagesPayload = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...safeHistory,
    { role: 'user', content: trimmedMessage },
  ];

  let lastError = null;
  for (const model of PREFERRED_MODELS) {
    try {
      const completion = await groq.chat.completions.create({
        messages: messagesPayload,
        model,
        temperature: 0.65,
        max_tokens: 180,
      });
      const reply = completion.choices?.[0]?.message?.content?.trim();
      if (reply) {
        return { status: 200, body: { reply } };
      }
    } catch (error) {
      lastError = error;
    }
  }

  console.error('Groq completion failed:', lastError?.message || lastError);
  return {
    status: 502,
    body: { fallback: true, error: 'Unable to reach AI provider right now.' },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const result = await generateChatReply({
      message: body.message,
      history: body.history,
      apiKey: process.env.GROQ_API_KEY,
    });
    return res.status(result.status).json(result.body);
  } catch (error) {
    console.error('Chat API handler error:', error);
    return res.status(500).json({ fallback: true, error: 'Internal server error' });
  }
}

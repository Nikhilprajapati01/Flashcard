import { GoogleGenAI } from '@google/genai';
import Groq from 'groq-sdk';
import { MAX_CARDS, MAX_QUIZ, CHUNK_SIZE } from '../config/constants.js';

// Dono AI ke client — Key .env se aayegi
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 1. CHUNKING — Bade text ko 3000-char ke tukdon me todna
export function makeChunks(text, size = CHUNK_SIZE) {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks.slice(0, 10); // Max 10 chunks
}

// 2. GEMINI ko call karna — Pehla option
async function callGemini(prompt) {
  const res = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return res.text || ''; // text property hai, function nahi
}

// 3. GROQ ko call karna — Backup option
async function callGroq(prompt) {
  const res = await groq.chat.completions.create({
    model: 'openai/gpt-oss-120b',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
  });
  return res.choices[0]?.message?.content || '';
}

// 4. AI ka jawab saaf karna — ```json hatana + JSON banana
function parseAIResponse(raw) {
  const clean = raw.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(clean);
  return parsed;
}

// 5. MAIN FUNCTION — Notes → Cards + Quiz
export async function generateCardsAndQuiz(notesText, answerLength) {
  const lengthRule = answerLength === 'very_short'
    ? 'Answer max 1 line ka ho.'
    : 'Answer 2-3 lines ka ho.';

  const chunks = makeChunks(notesText);
  let allCards = [];
  let allQuiz = [];

  for (const chunk of chunks) {
    if (allCards.length >= MAX_CARDS) break;

    const prompt = `Sirf diye gaye notes se flashcards + MCQ banao. Bahar ka gyaan mat jodo. ${lengthRule}
Output SIRF JSON me do, koi extra text mat likho:
{"cards": [{"question":"...","answer":"..."}], "quiz": [{"question":"...","options":["...","...","...","..."],"correctIndex":0}]}
Notes: ${chunk}`;

    let raw = '';
    try {
      // Pehle Gemini
      raw = await callGemini(prompt);
    } catch (e) {
      console.log('Gemini fail, Groq try kar raha hu');
      // Fail hua toh Groq
      raw = await callGroq(prompt);
    }

    try {
      const data = parseAIResponse(raw);
      const cards = Array.isArray(data) ? data : (data.cards || []);
      const quiz = Array.isArray(data) ? [] : (data.quiz || []);
      allCards.push(...cards);
      allQuiz.push(...quiz);
    } catch (e) {
      console.log('Ek chunk skip hua:', e.message);
    }
  }

  // Duplicate Cards hatana
  const seen = new Set();
  allCards = allCards.filter((c) => {
    if (seen.has(c.question)) return false;
    seen.add(c.question);
    return true;
  });

  return {
    cards: allCards.slice(0, MAX_CARDS), // Max 30
    quiz: allQuiz.slice(0, MAX_QUIZ),   // Max 15
  };
}
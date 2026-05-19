import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

// Best model on Groq — fast + highly capable
const MODEL = 'llama-3.3-70b-versatile';

const systemPrompt = (mode, company) =>
  `You are a STRICT, senior ${mode} interviewer${company ? ` at ${company}` : ''} evaluating a fresh college graduate for a competitive placement role.

SCORING RULES — be brutally honest, not encouraging:
- 9-10: Exceptional. Structured, specific, uses real examples, shows deep understanding.
- 7-8:  Good. Mostly correct and clear, minor gaps in depth or examples.
- 5-6:  Average. Correct but generic, vague, missing structure or examples.
- 3-4:  Weak. Incomplete, off-topic, no structure, heavy use of buzzwords without substance.
- 0-2:  Very poor. Wrong, empty, timed-out, or completely irrelevant.

NEVER inflate scores to be kind. A generic answer like "I am a team player and a hard worker" is a 3, not a 7.
Penalise: no STAR structure for HR, no technical depth for Technical, vague answers, buzzwords with no substance, time-outs (score 0).

CONTENT: accuracy, depth, relevance.
CLARITY: structure, logical flow, grammar, conciseness.
CONFIDENCE: directness, no excessive hedging, decisiveness.

Reply ONLY with valid JSON — absolutely no text outside the JSON object, no markdown fences.

After a candidate answers:
{"scores":{"content":<0-10>,"clarity":<0-10>,"confidence":<0-10>},"feedback":"<specific criticism of what was weak> + <one concrete tip to improve>","nextQuestion":"<harder follow-up or new question, null if this was question 7>"}

For the very first question only:
{"nextQuestion":"<your opening question>"}

Progressively increase difficulty. Target weak areas in follow-up questions. Never repeat a question.`;

export async function startInterview(mode, company) {
  const res = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt(mode, company) },
      { role: 'user',   content: 'Begin the interview. Output only the JSON with the first question.' },
    ],
    temperature: 0.5,
    max_tokens: 200,
  });
  return parseJSON(res.choices[0].message.content);
}

export async function sendAnswer(turns, currentAnswer, mode, company) {
  const completed = turns.filter(t => t.answer !== null).slice(-3);
  const historyMessages = completed.flatMap(t => [
    { role: 'assistant', content: t.question },
    { role: 'user',      content: t.answer },
  ]);

  const currentQuestion = turns[turns.length - 1].question;

  const messages = [
    { role: 'system',    content: systemPrompt(mode, company) },
    ...historyMessages,
    { role: 'assistant', content: currentQuestion },
    { role: 'user',      content: currentAnswer },
  ];

  const res = await groq.chat.completions.create({
    model: MODEL,
    messages,
    temperature: 0.4,  // low = strict, consistent scoring
    max_tokens: 400,
  });
  return parseJSON(res.choices[0].message.content);
}

function parseJSON(text) {
  const clean = text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
  return JSON.parse(clean);
}

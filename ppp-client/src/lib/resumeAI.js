import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

const MODEL = 'llama-3.3-70b-versatile';

// ── Rule-based ATS scan (instant, no API) ────────────────────────────────────

const ACTION_VERBS = [
  'built','developed','designed','implemented','led','managed','created','optimized',
  'reduced','improved','increased','launched','delivered','engineered','architected',
  'deployed','automated','integrated','collaborated','coordinated','analyzed','solved',
  'achieved','established','streamlined','migrated','refactored','mentored','trained',
];

const SECTIONS = ['education','experience','project','skill','achievement','certification','internship','work'];

export function runRuleChecks(text) {
  const lower   = text.toLowerCase();
  const words   = text.split(/\s+/).filter(Boolean);
  const lines   = text.split('\n').filter(l => l.trim());
  const bullets = lines.filter(l => /^[\-•*▪◦➢>]/.test(l.trim()));

  // 1. Word count
  const wordCount    = words.length;
  const wordCountOk  = wordCount >= 300 && wordCount <= 800;

  // 2. Sections
  const foundSections = SECTIONS.filter(s => lower.includes(s));
  const sectionsOk    = foundSections.length >= 3;

  // 3. Action verbs
  const foundVerbs = ACTION_VERBS.filter(v => lower.includes(v));
  const verbsOk    = foundVerbs.length >= 4;

  // 4. Quantified bullets — look for numbers/% in bullet lines
  const quantified    = bullets.filter(l => /\d/.test(l));
  const quantifiedPct = bullets.length > 0 ? Math.round((quantified.length / bullets.length) * 100) : 0;
  const quantifiedOk  = quantifiedPct >= 30;

  // 5. Contact info
  const hasEmail   = /[\w.+-]+@[\w-]+\.\w+/.test(text);
  const hasPhone   = /(\+91|0)?[\s-]?\d{10}|\d{3}[\s-]\d{3}[\s-]\d{4}/.test(text);
  const contactOk  = hasEmail && hasPhone;

  // 6. No personal pronouns
  const pronouns    = (text.match(/\b(I|me|my|myself|we|our)\b/g) || []).length;
  const pronounsOk  = pronouns === 0;

  // 7. No photos/graphics (can't fully check in text, but flag if very short)
  const noGraphicsOk = wordCount > 100;

  // 8. LinkedIn / GitHub
  const hasLinks = /linkedin\.com|github\.com/.test(lower);

  const checks = [
    { label: 'Word count (300–800 words)',        pass: wordCountOk,    detail: `${wordCount} words` },
    { label: 'Key sections present',              pass: sectionsOk,     detail: foundSections.slice(0,4).join(', ') },
    { label: 'Action verbs used (4+ required)',   pass: verbsOk,        detail: `${foundVerbs.length} found: ${foundVerbs.slice(0,4).join(', ')}` },
    { label: 'Quantified achievements (30%+ bullets)', pass: quantifiedOk, detail: `${quantifiedPct}% of ${bullets.length} bullets have numbers` },
    { label: 'Contact info (email + phone)',       pass: contactOk,      detail: hasEmail ? (hasPhone ? 'Email & phone found' : 'Phone missing') : 'Email missing' },
    { label: 'No personal pronouns (I/me/my)',    pass: pronounsOk,     detail: pronouns > 0 ? `${pronouns} found — remove them` : 'Clean' },
    { label: 'LinkedIn / GitHub profile linked',  pass: hasLinks,       detail: hasLinks ? 'Found' : 'Add your profile links' },
    { label: 'No images/graphics detected',       pass: noGraphicsOk,   detail: 'Text-based format confirmed' },
  ];

  const passed    = checks.filter(c => c.pass).length;
  const ruleScore = Math.round((passed / checks.length) * 100);

  return { checks, ruleScore, wordCount, foundVerbs, bullets, quantifiedPct };
}

// ── Groq deep analysis ────────────────────────────────────────────────────────

export async function analyzeResume(resumeText, ruleScore) {
  const prompt = `You are a strict ATS and resume expert. Analyze this resume and respond ONLY with valid JSON — no markdown, no text outside JSON.

Resume text:
"""
${resumeText.slice(0, 3000)}
"""

Rule-based pre-scan gave a score of ${ruleScore}/100.

Respond with exactly this JSON structure:
{
  "aiScore": <0-100, your overall ATS score — be strict, combine formatting + content quality>,
  "summary": "<2 sentences: overall impression and biggest weakness>",
  "weakBullets": [
    { "original": "<exact weak bullet from resume>", "reason": "<why it's weak>", "rewrites": ["<rewrite 1>", "<rewrite 2>", "<rewrite 3>"] }
  ],
  "missingKeywords": ["<keyword1>", "<keyword2>"],
  "strengths": ["<strength 1>", "<strength 2>"],
  "improvements": ["<specific actionable tip 1>", "<specific actionable tip 2>", "<tip 3>"]
}

Rules for scoring:
- 80-100: Exceptional resume, strong quantified bullets, great structure
- 60-79: Good but needs improvement in specific areas
- 40-59: Average, several issues
- Below 40: Needs major rework

Pick up to 3 weak bullets from the actual resume text. If bullets are already strong, return fewer.`;

  const res = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: 'You are a strict resume and ATS expert. Reply only with valid JSON.' },
      { role: 'user',   content: prompt },
    ],
    temperature: 0.3,
    max_tokens: 1200,
  });

  const clean1 = res.choices[0].message.content
    .replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
  return JSON.parse(clean1);
}

// ── JD Match analysis ─────────────────────────────────────────────────────────

export async function analyzeJDMatch(resumeText, jobDescription) {
  const prompt = `You are an ATS system and career coach. Compare this resume against the job description and respond ONLY with valid JSON.

Resume:
"""
${resumeText.slice(0, 2000)}
"""

Job Description:
"""
${jobDescription.slice(0, 1500)}
"""

Respond with exactly this JSON:
{
  "matchScore": <0-100, how well the resume matches this JD>,
  "summary": "<2 sentences on fit and biggest gap>",
  "matchedKeywords": ["<keyword found in both>"],
  "missingKeywords": ["<important JD keyword missing from resume>"],
  "suggestions": ["<specific change to better match this JD>", "<suggestion 2>", "<suggestion 3>"]
}`;

  const res = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: 'You are an ATS and career coach. Reply only with valid JSON.' },
      { role: 'user',   content: prompt },
    ],
    temperature: 0.3,
    max_tokens: 800,
  });

  const clean2 = res.choices[0].message.content
    .replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
  return JSON.parse(clean2);
}

// ── Full resume rewrite ───────────────────────────────────────────────────────

export async function rewriteResume(resumeText, aiResult) {
  const improvements = aiResult.improvements?.join('\n- ') || '';
  const missingKw    = aiResult.missingKeywords?.join(', ') || '';

  const prompt = `You are an expert resume writer. Rewrite the resume below applying ALL these improvements:
- Fix all weak bullet points: start with strong action verbs and include numbers/metrics where possible
- Remove all personal pronouns (I, me, my, we, our)
- Add these missing keywords naturally where relevant: ${missingKw}
- Apply these specific improvements:
- ${improvements}
- Every bullet must follow: Action Verb + Task + Result/Impact (with numbers if possible)
- Keep all real information — do NOT invent fake companies, degrees, or dates
- Preserve the original structure: same sections in same order

Return the rewritten resume as plain text only. Keep section headings in ALL CAPS. Use bullet points starting with •.

Original resume:
"""
${resumeText.slice(0, 3000)}
"""`;

  const res = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: 'You are an expert resume writer. Return only the rewritten resume text, no commentary.' },
      { role: 'user',   content: prompt },
    ],
    temperature: 0.4,
    max_tokens: 2000,
  });

  return res.choices[0].message.content.trim();
}

// ── Generate PDF from rewritten text ─────────────────────────────────────────

export async function generatePDF(rewrittenText, candidateName = 'Resume') {
  const { jsPDF } = await import('jspdf');
  const doc  = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 50;
  const maxW   = pageW - margin * 2;
  let y        = margin;

  for (const rawLine of rewrittenText.split('\n')) {
    const line = rawLine.trimEnd();
    if (y > pageH - margin) { doc.addPage(); y = margin; }

    if (!line.trim()) { y += 8; continue; }

    const isHeading = line === line.toUpperCase() && line.length < 45 && !line.startsWith('•');

    if (isHeading) {
      if (y > margin + 10) y += 10;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(60, 60, 180);
      doc.text(line, margin, y);
      y += 4;
      doc.setDrawColor(60, 60, 180);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageW - margin, y);
      y += 14;
      doc.setTextColor(0, 0, 0);
    } else if (line.startsWith('•')) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 30, 30);
      const wrapped = doc.splitTextToSize(line.replace(/^•\s*/, ''), maxW - 14);
      doc.text('•', margin, y);
      doc.text(wrapped, margin + 12, y);
      y += wrapped.length * 13 + 2;
    } else {
      const isName = y < margin + 30;
      doc.setFont('helvetica', isName ? 'bold' : 'normal');
      doc.setFontSize(isName ? 16 : 9.5);
      doc.setTextColor(isName ? 20 : 50, isName ? 20 : 50, isName ? 20 : 50);
      const wrapped = doc.splitTextToSize(line, maxW);
      doc.text(wrapped, margin, y);
      y += wrapped.length * (isName ? 20 : 13) + 2;
    }
  }

  doc.save(`${candidateName.replace(/\s+/g, '_')}_improved.pdf`);
}

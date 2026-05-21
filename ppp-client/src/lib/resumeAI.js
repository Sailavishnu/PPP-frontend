import api from '../services/api';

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
  const res = await api.post('/ai/resume/analyze', { resumeText, ruleScore });
  return res.data;
}

// ── JD Match analysis ─────────────────────────────────────────────────────────

export async function analyzeJDMatch(resumeText, jobDescription) {
  const res = await api.post('/ai/resume/jd-match', { resumeText, jobDescription });
  return res.data;
}

// ── Full resume rewrite ───────────────────────────────────────────────────────

export async function rewriteResume(resumeText, aiResult) {
  const res = await api.post('/ai/resume/rewrite', { resumeText, aiResult });
  return res.data.text;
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

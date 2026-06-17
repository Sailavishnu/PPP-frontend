import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

// Keyed by theme so re-init happens only when dark/light switches.
let _initializedTheme = null;

function initMermaid(dark) {
  const theme = dark ? 'dark' : 'light';
  if (_initializedTheme === theme) return;   // ← guard: never double-init
  _initializedTheme = theme;

  mermaid.initialize({
    startOnLoad: false,
    theme: dark ? 'dark' : 'neutral',
    themeVariables: dark ? {
      primaryColor:        '#312e81',
      primaryTextColor:    '#e0e4f0',
      primaryBorderColor:  '#4f46e5',
      lineColor:           '#6366f1',
      secondaryColor:      '#1e1b4b',
      tertiaryColor:       '#13131f',
      background:          '#0d0d1a',
      mainBkg:             '#1a1a2e',
      nodeBorder:          '#4f46e5',
      clusterBkg:          '#1e1e2e',
      titleColor:          '#a5b4fc',
      edgeLabelBackground: '#1a1a2e',
      fontFamily: 'ui-monospace, SFMono-Regular, monospace',
    } : {
      primaryColor:        '#eef2ff',
      primaryTextColor:    '#1e2340',
      primaryBorderColor:  '#6366f1',
      lineColor:           '#6366f1',
      secondaryColor:      '#f0f2ff',
      tertiaryColor:       '#f8f9ff',
      background:          '#ffffff',
      mainBkg:             '#f0f2ff',
      nodeBorder:          '#6366f1',
      clusterBkg:          '#f8f9ff',
      titleColor:          '#4338ca',
      edgeLabelBackground: '#eef2ff',
      fontFamily: 'ui-monospace, SFMono-Regular, monospace',
    },
    flowchart: { curve: 'basis', padding: 15 },
    sequence:  { actorMargin: 50, messageMargin: 35 },
  });
}

export default function MermaidDiagram({ code, className = '' }) {
  const ref             = useRef(null);
  const [svg, setSvg]   = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!code?.trim()) return;
    const dark = document.documentElement.classList.contains('dark');
    initMermaid(dark);

    const id = `mmd-${Math.random().toString(36).slice(2)}`;
    mermaid.render(id, code.trim())
      .then(({ svg: rendered }) => { setSvg(rendered); setError(''); })
      .catch(err              => { setError(err?.message ?? 'Diagram error'); setSvg(''); });
  }, [code]);

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-xs text-red-500 font-mono">
        Diagram error: {error}
      </div>
    );
  }

  if (!svg) return null;

  return (
    <div
      ref={ref}
      className={`mermaid-wrap overflow-x-auto rounded-xl border border-[#E2E6F0] dark:border-[#272A38]
                  bg-white dark:bg-[#0d0d1a] p-4 ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

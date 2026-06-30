import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SUBJECT_AREAS, getTopicById } from '../../data/subjects/topics';
import { SUBJECT_CONTENT } from '../../data/subjects/content';
import { getQuestionsByTopic } from '../../data/subjects/questions';
import { useSubjectStore } from '../../store/subjectStore';
import SubjectLearnPanel    from '../../components/subjects/SubjectLearnPanel';

// Views: 'home' | 'learn'

export default function Subjects() {
  const [searchParams] = useSearchParams();
  const [view,          setView]          = useState('home');
  const [activeAreaId,  setActiveAreaId]  = useState(null);
  const [activeTopic,   setActiveTopic]   = useState(null);

  const results   = useSubjectStore(s => s.results);

  const areaParam  = searchParams.get('area');
  const topicParam = searchParams.get('topic');

  useEffect(() => {
    if (topicParam) {
      const t = getTopicById(topicParam);
      if (t) {
        setActiveAreaId(t.areaId);
        setActiveTopic(t);
        setView('learn');
        return;
      }
    }

    if (areaParam && SUBJECT_AREAS.some(a => a.id === areaParam)) {
      setActiveAreaId(areaParam);
      setView('home');
    }
  }, [areaParam, topicParam]);

  const filteredAreas = activeAreaId
    ? SUBJECT_AREAS.filter(a => a.id === activeAreaId)
    : SUBJECT_AREAS;

  /* ── navigation ── */
  const openLearn = (topicId) => {
    setActiveTopic(getTopicById(topicId));
    setView('learn');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView('home');
    setActiveTopic(null);
    window.scrollTo(0, 0);
  };

  /* ── render ── */
  return (
    <div className="space-y-6">

      {/* Top bar */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          {view !== 'home' && (
            <button onClick={goHome}
              className="p-2 rounded-xl hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
              <svg className="w-5 h-5 text-[#3d4468] dark:text-[#8890A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
          )}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">
              {view === 'home'  ? 'Subjects' : activeTopic?.label}
            </h1>
            <p className="text-[#3d4468] dark:text-white text-xs sm:text-sm mt-0.5">
              Learn any topic you want with AI-powered guidance.
            </p>
          </div>
        </div>
      </div>

      {/* HOME */}
      {view === 'home' && (
        <HomeView
          areas={SUBJECT_AREAS}
          filteredAreas={filteredAreas}
          activeAreaId={activeAreaId}
          setActiveAreaId={setActiveAreaId}
          onLearn={openLearn}
          results={results}
        />
      )}

      {view === 'learn' && activeTopic && (
        <SubjectLearnPanel
          topicId={activeTopic.id}
        />
      )}
    </div>
  );
}

/* ── HOME VIEW ── */
function HomeView({ areas, filteredAreas, activeAreaId, setActiveAreaId, onLearn, results }) {
  return (
    <div className="space-y-6">

      {/* Subject filter pills */}
      <div className="flex flex-wrap gap-2">
        <FilterPill active={activeAreaId === null} onClick={() => setActiveAreaId(null)} label="All Subjects" icon="📚" />
        {areas.map(area => (
          <FilterPill
            key={area.id}
            active={activeAreaId === area.id}
            onClick={() => setActiveAreaId(activeAreaId === area.id ? null : area.id)}
            label={area.label}
            icon={area.icon}
          />
        ))}
      </div>

      {/* Recent test scores */}
      {results.length > 0 && (
        <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38]
                        bg-[#F8F9FF] dark:bg-[#13131f] p-4">
          <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-3">
            Recent Test Scores
          </div>
          <div className="flex flex-wrap gap-2">
            {results.slice(0, 6).map(r => (
              <div key={r.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38]
                           bg-white dark:bg-[#0d0d1a] text-sm">
                <span className={`font-bold ${r.score >= 80 ? 'text-emerald-500' : r.score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                  {r.score}%
                </span>
                <span className="text-[#3d4468] dark:text-[#8890A8] text-xs">
                  {((r.config?.topicLabels) ?? []).slice(0, 2).join(', ')}
                  {((r.config?.topicLabels) ?? []).length > 2 ? '…' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {filteredAreas.map(area => (
        <AreaSection
          key={area.id}
          area={area}
          onLearn={onLearn}
          results={results}
        />
      ))}
    </div>
  );
}

function FilterPill({ active, onClick, label, icon }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
        active
          ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/25'
          : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400 hover:text-indigo-500'
      }`}
    >
      <span>{icon}</span>
      {label}
    </button>
  );
}

function AreaSection({ area, onLearn, results }) {
  const [open, setOpen] = useState(true);

  const bestForArea = useMemo(() => {
    const areaTopicIds = area.topics.map(t => t.id);
    return results.reduce((acc, r) => {
      (r.config?.topicIds ?? []).forEach(tid => {
        if (areaTopicIds.includes(tid)) {
          if (!acc[tid] || r.score > acc[tid]) acc[tid] = r.score;
        }
      });
      return acc;
    }, {});
  }, [results, area.topics]);

  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">

      {/* Area header — div not button to avoid nested button violation */}
      <div
        onClick={() => setOpen(o => !o)}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setOpen(o => !o)}
        className={`w-full flex items-center justify-between p-5 cursor-pointer
                    bg-gradient-to-r ${area.color} hover:opacity-95 transition-opacity`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{area.icon}</span>
          <div className="text-left">
            <div className="text-white font-bold text-base">{area.label}</div>
            <div className="text-white/70 text-xs">{area.description}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/80 text-xs font-medium">{area.topics.length} topics</span>
          <div className="flex items-center gap-2">
            <svg
              className={`w-5 h-5 text-white transition-transform ${open ? 'rotate-90' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Topic grid — glassmorphism cards */}
      {open && (
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3
                        bg-white dark:bg-[#0d0d1a]">
          {area.topics.map(topic => (
            <TopicGlassCard
              key={topic.id}
              topic={topic}
              area={area}
              bestScore={bestForArea[topic.id]}
              onLearn={() => onLearn(topic.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function TopicGlassCard({ topic, area, bestScore, onLearn }) {
  const content   = SUBJECT_CONTENT[topic.id];
  const qCount    = getQuestionsByTopic(topic.id).length;
  const fCount    = content?.formulas?.length ?? 0;
  const ftCount   = content?.freqTypes?.length ?? 0;

  const isHighlighted = topic.label.toLowerCase().includes('dsa pattern') || topic.label.toLowerCase() === 'dsa patterns';

  return (
    <div
      className={`relative rounded-xl overflow-hidden group
                  shadow-sm hover:shadow-md
                  transition-all duration-200 hover:-translate-y-1
                  ${isHighlighted
                    ? 'border-2 border-indigo-500 dark:border-indigo-400'
                    : 'border border-white/10 dark:border-white/5 bg-white/60 dark:bg-[#13131f]/80 backdrop-blur-md'}`}
      style={isHighlighted ? {
        background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(168,85,247,0.10) 100%)',
        boxShadow: '0 0 0 2px rgba(99,102,241,0.3), 0 4px 20px rgba(99,102,241,0.25)',
      } : {}}
    >
      {/* Gradient top accent — extra thick + animated for highlight */}
      {isHighlighted ? (
        <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 animate-pulse" />
      ) : (
        <div className={`h-0.5 bg-gradient-to-r ${area.color}`} />
      )}

      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">{topic.icon}</span>
            <span className={`text-sm font-semibold leading-tight ${
              isHighlighted
                ? 'bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-300 dark:to-violet-300 bg-clip-text text-transparent'
                : 'text-[#07090f] dark:text-[#F0F2FF]'
            }`}>
              {topic.label}
            </span>
            {isHighlighted && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-extrabold
                bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm shadow-indigo-500/40
                animate-bounce" style={{ animationDuration: '2s' }}>
                ⚡ Must Do
              </span>
            )}
          </div>
          {bestScore != null && (
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
              bestScore >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' :
              bestScore >= 50 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
                                'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
            }`}>
              {bestScore}%
            </span>
          )}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-[#3d4468] dark:text-[#8890A8] justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <span>{qCount} questions</span>
            {fCount > 0  && <span>· {fCount} formulas</span>}
            {ftCount > 0 && <span>· {ftCount} examples</span>}
            {content
              ? <span className="text-emerald-500">· Content ready</span>
              : <span className="text-amber-500">· Coming soon</span>}
          </div>
          <button
            onClick={onLearn}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all flex-shrink-0 ${
              content
                ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800/50'
                : 'bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#8890A8] dark:text-[#6b7080] border border-[#E2E6F0] dark:border-[#272A38]'
            }`}
          >
            {content ? 'Learn' : 'Coming Soon'}
          </button>
        </div>
      </div>
    </div>
  );
}

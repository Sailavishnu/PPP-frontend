// Interview round registry
// Round 1 = Aptitude (already exists in /aptitude)
// Round 2 = Group Discussion, Round 3 = Technical, Round 4 = Managerial, Round 5 = HR

export const INTERVIEW_AREAS = [
  {
    id: 'group_discussion',
    label: 'Group Discussion',
    icon: '💬',
    color: 'from-amber-500 to-orange-600',
    description: 'Communication, teamwork, and clarity of thought — the first filter after aptitude',
    topics: [
      { id: 'gd_current_affairs',   label: 'Current Affairs & News Topics',  icon: '📰', areaId: 'group_discussion' },
      { id: 'gd_abstract',          label: 'Abstract & Opinion Topics',      icon: '💭', areaId: 'group_discussion' },
      { id: 'gd_case_based',        label: 'Case-Based GD',                  icon: '📊', areaId: 'group_discussion' },
      { id: 'gd_tech_trends',       label: 'Tech & Industry Trends',         icon: '🚀', areaId: 'group_discussion' },
    ],
  },
  {
    id: 'technical',
    label: 'Technical Round',
    icon: '💻',
    color: 'from-indigo-500 to-violet-600',
    description: 'CS fundamentals, project questions, coding trace — asked in every tech interview',
    topics: [
      { id: 'intro_questions',      label: 'Self Introduction & Background', icon: '🙋', areaId: 'technical' },
      { id: 'oop_concepts',         label: 'OOP & Programming Paradigms',    icon: '🧬', areaId: 'technical' },
      { id: 'dsa_questions',        label: 'DSA & Problem Solving',          icon: '🧩', areaId: 'technical' },
      { id: 'dbms_sql',             label: 'DBMS & SQL Queries',             icon: '🗄️', areaId: 'technical' },
      { id: 'os_concepts',          label: 'Operating Systems',              icon: '⚙️', areaId: 'technical' },
      { id: 'networking',           label: 'Computer Networks',              icon: '🌐', areaId: 'technical' },
      { id: 'coding_questions',     label: 'Code Trace & Dry Run',           icon: '🖥️', areaId: 'technical' },
      { id: 'project_questions',    label: 'Project-Based Questions',        icon: '🏗️', areaId: 'technical' },
      { id: 'puzzles_logic',        label: 'Puzzles & Logical Reasoning',    icon: '🧠', areaId: 'technical' },
    ],
  },
  {
    id: 'managerial',
    label: 'Managerial Round',
    icon: '📋',
    color: 'from-sky-500 to-blue-600',
    description: 'Decision-making, leadership, and how you handle real-world work scenarios',
    topics: [
      { id: 'leadership',           label: 'Leadership & Teamwork',          icon: '👥', areaId: 'managerial' },
      { id: 'conflict_resolution',  label: 'Conflict & Problem Resolution',  icon: '⚡', areaId: 'managerial' },
      { id: 'decision_making',      label: 'Decision Making Scenarios',      icon: '🎯', areaId: 'managerial' },
      { id: 'time_management',      label: 'Time & Priority Management',     icon: '⏱️', areaId: 'managerial' },
      { id: 'failure_learning',     label: 'Failures & Lessons Learned',     icon: '📉', areaId: 'managerial' },
    ],
  },
  {
    id: 'hr',
    label: 'HR Round',
    icon: '🤝',
    color: 'from-emerald-500 to-teal-600',
    description: 'Personality, attitude, and fitment — the final gate before offer',
    topics: [
      { id: 'self_intro',           label: 'Tell Me About Yourself',         icon: '🎤', areaId: 'hr' },
      { id: 'strengths_weaknesses', label: 'Strengths & Weaknesses',         icon: '⚖️', areaId: 'hr' },
      { id: 'situational',          label: 'Situational & STAR Questions',   icon: '🌟', areaId: 'hr' },
      { id: 'company_fit',          label: 'Why This Company / Role',        icon: '🏢', areaId: 'hr' },
      { id: 'career_goals',         label: 'Short & Long Term Goals',        icon: '🎯', areaId: 'hr' },
      { id: 'relocation_flexibility', label: 'Relocation & Shift Flexibility', icon: '✈️', areaId: 'hr' },
      { id: 'salary_closing',       label: 'Salary, Notice & Closing',       icon: '💼', areaId: 'hr' },
    ],
  },
];

export function getInterviewAreaById(id) {
  return INTERVIEW_AREAS.find(a => a.id === id);
}

export function getInterviewTopicById(topicId) {
  for (const area of INTERVIEW_AREAS) {
    const t = area.topics.find(t => t.id === topicId);
    if (t) return { ...t, areaLabel: area.label };
  }
  return null;
}

export function getAllInterviewTopics() {
  return INTERVIEW_AREAS.flatMap(a => a.topics);
}
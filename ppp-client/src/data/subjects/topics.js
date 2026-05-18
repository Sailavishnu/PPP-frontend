// Subject registry — mirrors aptitude/topics.js structure
// Areas = subjects, topics = sub-chapters within each subject

export const SUBJECT_AREAS = [
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    icon: '🌳',
    color: 'from-indigo-500 to-violet-600',
    description: 'Most critical for product company coding rounds',
    topics: [
      { id: 'complexity',        label: 'Complexity Analysis',      icon: '📊', areaId: 'dsa' },
      { id: 'recursion',         label: 'Recursion & Backtracking', icon: '🔄', areaId: 'dsa' },
      { id: 'arrays',            label: 'Arrays',                   icon: '📦', areaId: 'dsa' },
      { id: 'strings',           label: 'Strings',                  icon: '🔤', areaId: 'dsa' },
      { id: 'linked_list',       label: 'Linked Lists',             icon: '🔗', areaId: 'dsa' },
      { id: 'stack',              label: 'Stack',                    icon: '📚', areaId: 'dsa' },
      { id: 'queue',              label: 'Queue',                    icon: '🎯', areaId: 'dsa' },
      { id: 'hashing',           label: 'Hashing',                  icon: '#️⃣', areaId: 'dsa' },
      { id: 'trees',             label: 'Trees & BST',              icon: '🌲', areaId: 'dsa' },
      { id: 'heaps',             label: 'Heaps & Priority Queue',   icon: '⛰️', areaId: 'dsa' },
      { id: 'graphs',            label: 'Graphs',                   icon: '🕸️', areaId: 'dsa' },
      { id: 'sorting',           label: 'Sorting Algorithms',       icon: '🔀', areaId: 'dsa' },
      { id: 'dynamic_prog',      label: 'Dynamic Programming',      icon: '🧩', areaId: 'dsa' },
      { id: 'tries',             label: 'Tries',                    icon: '📖', areaId: 'dsa' },
    ],
  },
  {
    id: 'oops',
    label: 'Object Oriented Programming',
    icon: '📦',
    color: 'from-pink-500 to-rose-600',
    description: 'Concepts asked in almost every interview',
    topics: [
      { id: 'oop_pillars',       label: 'Four Pillars of OOP',      icon: '🏛️', areaId: 'oops' },
      { id: 'classes_objects',   label: 'Classes & Objects',        icon: '🏗️', areaId: 'oops' },
      { id: 'inheritance',       label: 'Inheritance',              icon: '👨‍👩‍👧', areaId: 'oops' },
      { id: 'polymorphism',      label: 'Polymorphism',             icon: '🎭', areaId: 'oops' },
      { id: 'abstract_interface',label: 'Abstract Class & Interface','icon': '📐', areaId: 'oops' },
      { id: 'oop_advanced',      label: 'Advanced OOP Concepts',    icon: '⚙️', areaId: 'oops' },
    ],
  },
  {
    id: 'dbms',
    label: 'Database Management System',
    icon: '🗄️',
    color: 'from-emerald-500 to-teal-600',
    description: 'SQL and DB concepts heavily tested in all rounds',
    topics: [
      { id: 'dbms_vs_rdbms',     label: 'DBMS vs RDBMS',            icon: '📋', areaId: 'dbms' },
      { id: 'schema',            label: 'Schema & Data Models',     icon: '🗂️', areaId: 'dbms' },
      { id: 'keys',              label: 'Keys & Constraints',       icon: '🔑', areaId: 'dbms' },
      { id: 'er_diagram',        label: 'ER Diagrams',              icon: '🗺️', areaId: 'dbms' },
      { id: 'sql',               label: 'SQL (Joins, Queries)',      icon: '🔍', areaId: 'dbms' },
      { id: 'normalization',     label: 'Normalization',            icon: '📐', areaId: 'dbms' },
      { id: 'transactions',      label: 'Transactions & ACID',      icon: '🔒', areaId: 'dbms' },
      { id: 'concurrency',       label: 'Concurrency Control',      icon: '🔄', areaId: 'dbms' },
      { id: 'indexing',          label: 'Indexing & B+ Trees',      icon: '🌳', areaId: 'dbms' },
    ],
  },
  {
    id: 'os',
    label: 'Operating Systems',
    icon: '💻',
    color: 'from-blue-500 to-cyan-600',
    description: 'Process, memory & scheduling — core interview topics',
    topics: [
      { id: 'process_thread',    label: 'Process & Threads',        icon: '⚙️', areaId: 'os' },
      { id: 'cpu_scheduling',    label: 'CPU Scheduling',           icon: '📅', areaId: 'os' },
      { id: 'synchronization',   label: 'Synchronization',          icon: '🔄', areaId: 'os' },
      { id: 'memory_management', label: 'Memory Management',        icon: '🧠', areaId: 'os' },
      { id: 'deadlock',          label: 'Deadlocks',                icon: '💀', areaId: 'os' },
      { id: 'file_system',       label: 'File Systems',             icon: '📁', areaId: 'os' },
    ],
  },
  {
    id: 'cn',
    label: 'Computer Networks',
    icon: '🌐',
    color: 'from-amber-500 to-orange-600',
    description: 'Networking concepts asked in system design rounds',
    topics: [
      { id: 'osi_tcpip',         label: 'OSI & TCP/IP Model',       icon: '📶', areaId: 'cn' },
      { id: 'transport_layer',   label: 'Transport Layer',          icon: '🚚', areaId: 'cn' },
      { id: 'application_layer', label: 'Application Layer',        icon: '🌍', areaId: 'cn' },
      { id: 'ip_addressing',     label: 'IP & Addressing',          icon: '📍', areaId: 'cn' },
      { id: 'routing',           label: 'Routing & Switching',      icon: '🔀', areaId: 'cn' },
    ],
  },
  {
    id: 'se',
    label: 'Software Engineering',
    icon: '🛠️',
    color: 'from-violet-500 to-purple-600',
    description: 'SDLC, Agile and testing principles',
    topics: [
      { id: 'sdlc',              label: 'SDLC & Models',            icon: '🔁', areaId: 'se' },
      { id: 'agile_scrum',       label: 'Agile & Scrum',            icon: '🏃', areaId: 'se' },
      { id: 'testing',           label: 'Software Testing',         icon: '🧪', areaId: 'se' },
      { id: 'git_devops',        label: 'Git & DevOps',             icon: '⎇', areaId: 'se' },
    ],
  },
  {
    id: 'coa',
    label: 'Computer Organization & Architecture',
    icon: '🖥️',
    color: 'from-slate-500 to-gray-600',
    description: 'CPU, memory hierarchy and pipelining',
    topics: [
      { id: 'cpu_org',           label: 'CPU Organization',         icon: '🔲', areaId: 'coa' },
      { id: 'memory_hierarchy',  label: 'Memory Hierarchy',         icon: '📊', areaId: 'coa' },
      { id: 'pipelining',        label: 'Pipelining',               icon: '🔃', areaId: 'coa' },
      { id: 'instruction_set',   label: 'Instruction Set',          icon: '📝', areaId: 'coa' },
    ],
  },
  {
    id: 'system_design',
    label: 'System Design',
    icon: '🏗️',
    color: 'from-teal-500 to-green-600',
    description: 'Fresher-level architecture and scalability',
    topics: [
      { id: 'sys_basics',        label: 'Architecture Basics',      icon: '🏛️', areaId: 'system_design' },
      { id: 'caching',           label: 'Caching & CDN',            icon: '⚡', areaId: 'system_design' },
      { id: 'load_balancing',    label: 'Load Balancing & Scaling', icon: '⚖️', areaId: 'system_design' },
      { id: 'databases_scale',   label: 'Database Scaling',         icon: '📈', areaId: 'system_design' },
    ],
  },
  {
    id: 'webdev',
    label: 'Web Development',
    icon: '🌐',
    color: 'from-cyan-500 to-blue-600',
    description: 'HTML, CSS, JS, REST APIs and authentication',
    topics: [
      { id: 'html_css',          label: 'HTML & CSS Basics',        icon: '🎨', areaId: 'webdev' },
      { id: 'javascript',        label: 'JavaScript Core',          icon: '🟨', areaId: 'webdev' },
      { id: 'rest_api',          label: 'REST APIs',                icon: '🔌', areaId: 'webdev' },
      { id: 'auth',              label: 'Authentication & JWT',     icon: '🔑', areaId: 'webdev' },
    ],
  },
];

export function getSubjectById(id) {
  return SUBJECT_AREAS.find(a => a.id === id);
}

export function getTopicById(topicId) {
  for (const area of SUBJECT_AREAS) {
    const t = area.topics.find(t => t.id === topicId);
    if (t) return { ...t, areaId: area.id, areaLabel: area.label };
  }
  return null;
}

export function getAllTopics() {
  return SUBJECT_AREAS.flatMap(a => a.topics.map(t => ({ ...t, areaLabel: a.label })));
}

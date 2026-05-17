// Master topic registry — all aptitude areas and their sub-topics
// Each topic links to its formula file and question bank

export const APTITUDE_AREAS = [
  {
    id: 'quantitative',
    label: 'Quantitative Aptitude',
    icon: '🔢',
    color: 'from-indigo-500 to-purple-600',
    borderColor: 'border-indigo-500/30',
    glowColor: 'shadow-indigo-500/20',
    description: 'Numbers, arithmetic, algebra — tested in every campus drive',
    topics: [
      { id: 'number_system',      label: 'Number System',              icon: '🔣' },
      { id: 'hcf_lcm',           label: 'HCF & LCM',                  icon: '➗' },
      { id: 'percentage',         label: 'Percentage',                  icon: '📊' },
      { id: 'profit_loss',        label: 'Profit & Loss',               icon: '💰' },
      { id: 'simple_compound',    label: 'Simple & Compound Interest',  icon: '🏦' },
      { id: 'time_work',          label: 'Time & Work',                 icon: '⏱' },
      { id: 'pipes_cisterns',     label: 'Pipes & Cisterns',            icon: '🚿' },
      { id: 'time_speed_distance','label': 'Time, Speed & Distance',    icon: '🚀' },
      { id: 'averages',           label: 'Averages',                    icon: '📈' },
      { id: 'ratio_proportion',   label: 'Ratio & Proportion',          icon: '⚖️' },
      { id: 'mixtures',           label: 'Mixtures & Alligation',       icon: '🧪' },
      { id: 'ages',               label: 'Problems on Ages',            icon: '🎂' },
      { id: 'permutation_combo',  label: 'Permutation & Combination',   icon: '🔀' },
      { id: 'probability',        label: 'Probability',                  icon: '🎲' },
      { id: 'series',             label: 'Number Series',               icon: '📐' },
      { id: 'data_interpretation','label': 'Data Interpretation',       icon: '📉' },
      { id: 'geometry',           label: 'Geometry & Mensuration',      icon: '📐' },
      { id: 'algebra',            label: 'Algebra & Equations',         icon: '✏️' },
    ],
  },
  {
    id: 'logical',
    label: 'Logical Reasoning',
    icon: '🧩',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/30',
    glowColor: 'shadow-emerald-500/20',
    description: 'Pattern recognition, deduction, analytical puzzles',
    topics: [
      { id: 'series_pattern',     label: 'Series & Pattern',            icon: '🔁' },
      { id: 'coding_decoding',    label: 'Coding-Decoding',             icon: '🔐' },
      { id: 'blood_relations',    label: 'Blood Relations',             icon: '👨‍👩‍👧' },
      { id: 'direction_distance', label: 'Direction & Distance',        icon: '🧭' },
      { id: 'seating_arrangement','label': 'Seating Arrangement',       icon: '🪑' },
      { id: 'syllogism',          label: 'Syllogism',                   icon: '💬' },
      { id: 'clocks',             label: 'Clocks',                      icon: '🕐' },
      { id: 'calendars',          label: 'Calendars',                   icon: '📅' },
      { id: 'puzzles',            label: 'Puzzles & Brain Teasers',     icon: '🧠' },
      { id: 'input_output',       label: 'Input-Output',                icon: '⌨️' },
      { id: 'ranking_order',      label: 'Ranking & Order',             icon: '🏆' },
      { id: 'statements_conclusions','label': 'Statements & Conclusions', icon: '📋' },
      { id: 'analogy',            label: 'Analogy',                     icon: '🔗' },
      { id: 'odd_one_out',        label: 'Odd One Out',                 icon: '🔍' },
      { id: 'venn_diagrams',      label: 'Venn Diagrams',               icon: '⭕' },
    ],
  },
  {
    id: 'verbal',
    label: 'Verbal Ability',
    icon: '📝',
    color: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-500/30',
    glowColor: 'shadow-amber-500/20',
    description: 'English grammar, vocabulary, reading comprehension',
    topics: [
      { id: 'reading_comprehension','label': 'Reading Comprehension',   icon: '📖' },
      { id: 'synonyms_antonyms',  label: 'Synonyms & Antonyms',        icon: '🔄' },
      { id: 'fill_blanks',        label: 'Fill in the Blanks',          icon: '🖊️' },
      { id: 'sentence_correction','label': 'Sentence Correction',       icon: '✅' },
      { id: 'para_jumbles',       label: 'Para Jumbles',                icon: '🔀' },
      { id: 'idioms_phrases',     label: 'Idioms & Phrases',            icon: '💬' },
      { id: 'one_word_sub',       label: 'One Word Substitution',       icon: '🔤' },
      { id: 'spelling_errors',    label: 'Spelling Errors',             icon: '🅰️' },
      { id: 'cloze_test',         label: 'Cloze Test',                  icon: '📄' },
    ],
  },
];

export function getAreaById(id) {
  return APTITUDE_AREAS.find(a => a.id === id);
}

export function getTopicById(topicId) {
  for (const area of APTITUDE_AREAS) {
    const topic = area.topics.find(t => t.id === topicId);
    if (topic) return { ...topic, areaId: area.id, areaLabel: area.label };
  }
  return null;
}

// Master topic registry — all aptitude areas and their sub-topics
// Validated & restructured for placement-readiness — PPP v2
// Clocks/Calendars moved to Quantitative (formula-based)
// SI and CI split; Trains/Boats/Circular Tracks added as dedicated topics
// Non-Verbal added as composite; full Verbal/Logical coverage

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
      { id: 'number_system',        label: 'Number System',                  icon: '🔣', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro','Accenture'] },
      { id: 'hcf_lcm',             label: 'HCF & LCM',                      icon: '➗', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'percentage',           label: 'Percentages',                    icon: '📊', difficulty: 'Easy',     companies: ['TCS','Infosys','Wipro','HCL'] },
      { id: 'profit_loss',          label: 'Profit, Loss & Discount',        icon: '💰', difficulty: 'Easy',     companies: ['TCS','Infosys','Wipro','Cognizant'] },
      { id: 'ratio_proportion',     label: 'Ratio, Proportion & Partnership',icon: '⚖️', difficulty: 'Medium',   companies: ['TCS','Wipro','Capgemini','Deloitte'] },
      { id: 'averages',             label: 'Averages',                       icon: '📈', difficulty: 'Easy',     companies: ['TCS','Infosys','HCL'] },
      { id: 'mixtures',             label: 'Mixtures & Alligation',          icon: '🧪', difficulty: 'Medium',   companies: ['TCS','Wipro','LTIMindtree'] },
      { id: 'simple_interest',      label: 'Simple Interest',                icon: '🏦', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'compound_interest',    label: 'Compound Interest',              icon: '�', difficulty: 'Medium',   companies: ['Infosys','TCS','Deloitte'] },
      { id: 'time_speed_distance',  label: 'Time, Speed & Distance',         icon: '🚀', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro'] },
      { id: 'trains',               label: 'Trains',                         icon: '�', difficulty: 'Easy',     companies: ['TCS','Wipro','HCL','Capgemini'] },
      { id: 'boats_streams',        label: 'Boats & Streams',                icon: '⛵', difficulty: 'Easy',     companies: ['TCS','Infosys','Wipro'] },
      { id: 'circular_tracks',      label: 'Circular Tracks',                icon: '🏃', difficulty: 'Medium',   companies: ['TCS','Infosys','LTIMindtree'] },
      { id: 'time_work',            label: 'Time & Work',                    icon: '⏱', difficulty: 'Medium',   companies: ['TCS','Wipro','Capgemini','Cognizant'] },
      { id: 'pipes_cisterns',       label: 'Pipes & Cisterns',               icon: '🚿', difficulty: 'Medium',   companies: ['TCS','Wipro','HCL'] },
      { id: 'work_wages',           label: 'Work & Wages',                   icon: '💵', difficulty: 'Medium',   companies: ['TCS','Capgemini','Deloitte'] },
      { id: 'algebra',              label: 'Algebra & Equations',            icon: '✏️', difficulty: 'Medium',   companies: ['Infosys','TCS','Accenture'] },
      { id: 'surds_indices',        label: 'Surds & Indices',                icon: '√',  difficulty: 'Medium',   companies: ['TCS','Wipro','LTIMindtree'] },
      { id: 'logarithms',           label: 'Logarithms',                     icon: '🔬', difficulty: 'Hard',     companies: ['TCS NQT','Infosys','Accenture'] },
      { id: 'permutation_combo',    label: 'Permutation & Combination',      icon: '🔀', difficulty: 'Hard',     companies: ['Accenture','TCS','Infosys'] },
      { id: 'probability',          label: 'Probability',                    icon: '🎲', difficulty: 'Hard',     companies: ['Accenture','TCS','Cognizant'] },
      { id: 'data_interpretation',  label: 'Data Interpretation',            icon: '�', difficulty: 'Medium',   companies: ['Infosys','Wipro','Deloitte'] },
      { id: 'geometry',             label: 'Geometry',                       icon: '📐', difficulty: 'Medium',   companies: ['TCS','Wipro','HCL'] },
      { id: 'mensuration',          label: 'Mensuration',                    icon: '�', difficulty: 'Medium',   companies: ['TCS','Wipro','Accenture'] },
      { id: 'clocks',               label: 'Clocks',                         icon: '🕐', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'calendars',            label: 'Calendars',                      icon: '📅', difficulty: 'Easy',     companies: ['TCS','HCL','Capgemini'] },
      { id: 'data_sufficiency',     label: 'Data Sufficiency',               icon: '🔍', difficulty: 'Hard',     companies: ['Infosys','Wipro','Deloitte'] },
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
      { id: 'number_series',        label: 'Number Series',                  icon: '🔢', difficulty: 'Easy',     companies: ['TCS','Infosys','Wipro'] },
      { id: 'letter_series',        label: 'Letter Series',                  icon: '🔤', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'alpha_numeric_series', label: 'Alpha-Numeric Series',           icon: '�', difficulty: 'Medium',   companies: ['TCS NQT','Infosys'] },
      { id: 'coding_decoding',      label: 'Coding-Decoding',                icon: '🔐', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro','Cognizant'] },
      { id: 'analogy',              label: 'Analogy',                        icon: '🔗', difficulty: 'Easy',     companies: ['TCS','Wipro','HCL'] },
      { id: 'classification',       label: 'Classification (Odd One Out)',   icon: '🔍', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'blood_relations',      label: 'Blood Relations',                icon: '👨‍👩‍👧', difficulty: 'Easy',   companies: ['TCS','Wipro','Capgemini'] },
      { id: 'direction_sense',      label: 'Direction Sense',                icon: '🧭', difficulty: 'Easy',     companies: ['TCS','Wipro','HCL'] },
      { id: 'ranking_order',        label: 'Ranking & Ordering',             icon: '🏆', difficulty: 'Easy',     companies: ['TCS','Infosys','Wipro'] },
      { id: 'syllogism',            label: 'Syllogism',                      icon: '💬', difficulty: 'Medium',   companies: ['Infosys','TCS','Wipro'] },
      { id: 'seating_arrangement',  label: 'Seating Arrangement',            icon: '🪑', difficulty: 'Hard',     companies: ['Infosys','TCS','Wipro'] },
      { id: 'floor_puzzles',        label: 'Floor Puzzles',                  icon: '🏢', difficulty: 'Hard',     companies: ['Infosys','TCS','Deloitte'] },
      { id: 'box_puzzles',          label: 'Box Puzzles',                    icon: '📦', difficulty: 'Hard',     companies: ['Infosys','Wipro'] },
      { id: 'scheduling_puzzles',   label: 'Scheduling Puzzles',             icon: '📅', difficulty: 'Hard',     companies: ['Infosys','TCS','LTIMindtree'] },
      { id: 'input_output',         label: 'Input-Output',                   icon: '⌨️', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro'] },
      { id: 'statements_conclusions','label': 'Statements & Conclusions',    icon: '📋', difficulty: 'Medium',   companies: ['Infosys','TCS','Wipro'] },
      { id: 'assumptions',          label: 'Assumptions',                    icon: '🤔', difficulty: 'Medium',   companies: ['Infosys','Wipro','Deloitte'] },
      { id: 'arguments',            label: 'Arguments',                      icon: '⚡', difficulty: 'Medium',   companies: ['Infosys','Accenture'] },
      { id: 'cause_effect',         label: 'Cause & Effect',                 icon: '🔄', difficulty: 'Medium',   companies: ['Infosys','TCS'] },
      { id: 'course_of_action',     label: 'Course of Action',               icon: '🎯', difficulty: 'Medium',   companies: ['Infosys','Wipro'] },
      { id: 'venn_diagrams',        label: 'Venn Diagrams',                  icon: '⭕', difficulty: 'Medium',   companies: ['TCS','Wipro','Accenture'] },
      { id: 'non_verbal',           label: 'Non-Verbal Reasoning',           icon: '🖼️', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro'] },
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
      { id: 'grammar',              label: 'Grammar',                        icon: '📖', difficulty: 'Medium',   companies: ['Infosys','Wipro','TCS','Accenture'] },
      { id: 'error_spotting',       label: 'Error Spotting',                 icon: '🔎', difficulty: 'Medium',   companies: ['Infosys','Wipro','Capgemini'] },
      { id: 'sentence_correction',  label: 'Sentence Correction',            icon: '✅', difficulty: 'Medium',   companies: ['Infosys','TCS','Wipro'] },
      { id: 'fill_blanks',          label: 'Fill in the Blanks',             icon: '🖊️', difficulty: 'Easy',     companies: ['TCS','Wipro','HCL'] },
      { id: 'synonyms_antonyms',    label: 'Synonyms & Antonyms',            icon: '🔄', difficulty: 'Easy',     companies: ['TCS','Wipro','Cognizant'] },
      { id: 'vocabulary',           label: 'Vocabulary & Word Analysis',     icon: '📚', difficulty: 'Medium',   companies: ['Infosys','Accenture','Deloitte'] },
      { id: 'word_analogies',       label: 'Word Analogies',                 icon: '🔗', difficulty: 'Medium',   companies: ['TCS','Infosys','Wipro'] },
      { id: 'one_word_sub',         label: 'One Word Substitution',          icon: '🔤', difficulty: 'Easy',     companies: ['TCS','Wipro','Capgemini'] },
      { id: 'idioms_phrases',       label: 'Idioms & Phrases',               icon: '💬', difficulty: 'Medium',   companies: ['Wipro','Capgemini','HCL'] },
      { id: 'phrasal_verbs',        label: 'Phrasal Verbs',                  icon: '⚙️', difficulty: 'Medium',   companies: ['Wipro','Capgemini','Cognizant'] },
      { id: 'spelling_errors',      label: 'Spelling Errors',                icon: '🅰️', difficulty: 'Easy',     companies: ['TCS','Wipro','HCL'] },
      { id: 'reading_comprehension','label': 'Reading Comprehension',        icon: '📖', difficulty: 'Hard',     companies: ['Infosys','Wipro','Deloitte'] },
      { id: 'para_jumbles',         label: 'Para Jumbles',                   icon: '🔀', difficulty: 'Hard',     companies: ['TCS','Infosys','Wipro'] },
      { id: 'sentence_completion',  label: 'Sentence Completion',            icon: '📝', difficulty: 'Medium',   companies: ['Infosys','Accenture'] },
      { id: 'cloze_test',           label: 'Cloze Test',                     icon: '📄', difficulty: 'Hard',     companies: ['Infosys','Wipro','Accenture'] },
      { id: 'critical_reasoning',   label: 'Critical Reasoning',             icon: '🧠', difficulty: 'Hard',     companies: ['Infosys','Accenture','Deloitte'] },
      { id: 'fact_inference',       label: 'Fact, Inference & Judgement',    icon: '⚖️', difficulty: 'Hard',     companies: ['Infosys','Wipro'] },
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

export function getTopicsByDifficulty(difficulty) {
  const result = [];
  for (const area of APTITUDE_AREAS) {
    for (const topic of area.topics) {
      if (topic.difficulty === difficulty) {
        result.push({ ...topic, areaId: area.id, areaLabel: area.label });
      }
    }
  }
  return result;
}

export function getTopicsByCompany(company) {
  const result = [];
  for (const area of APTITUDE_AREAS) {
    for (const topic of area.topics) {
      if (topic.companies && topic.companies.some(c => c.toLowerCase().includes(company.toLowerCase()))) {
        result.push({ ...topic, areaId: area.id, areaLabel: area.label });
      }
    }
  }
  return result;
}

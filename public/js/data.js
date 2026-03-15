// ===== DATA STORE =====
const LearnovaData = {
  languages: {
    c: { name: 'C', icon: '⚙️', color: '#00d4ff', levels: 100 },
    cpp: { name: 'C++', icon: '🔷', color: '#b14fff', levels: 100 },
    python: { name: 'Python', icon: '🐍', color: '#00ff88', levels: 100 },
  },

  difficultyRanges: {
    beginner: { start: 1, end: 33, label: 'Beginner' },
    intermediate: { start: 34, end: 66, label: 'Intermediate' },
    pro: { start: 67, end: 100, label: 'Pro' }
  },

  // Hardcoded titles for early levels
  levelTitles: {
    c:      ['Hello, World!', 'Variables', 'Data Types', 'Operators', 'Conditionals', 'Loops', 'Functions', 'Arrays', 'Pointers', 'Structures'],
    cpp:    ['Intro to C++', 'Classes & Objects', 'Inheritance', 'Polymorphism', 'STL', 'File I/O', 'Advanced OOP', 'Exceptions', 'Templates', 'C++20 Modules'],
    python: ['Python Basics', 'Variables & Types', 'Control Flow', 'Functions', 'Lists & Tuples', 'Dictionaries', 'Modules', 'List Comprehensions', 'Decorators', 'Asyncio'],
  },

  fixedLevels: {
    c: [], // populated later
    cpp: [],
    python: []
  },

  getLevel(lang, levelNum) {
    const titles = this.levelTitles[lang];
    const category = levelNum <= 33 ? 'Beginner' : levelNum <= 66 ? 'Intermediate' : 'Pro';
    const title = titles[levelNum - 1] || `${category} ${lang.toUpperCase()} Challenge #${levelNum}`;
    
    // Check if fixed level exists
    const fixed = this.fixedLevels[lang].find(l => l.levelNumber === levelNum);
    if (fixed) return fixed;

    // Procedural generation for levels without fixed content
    const topics = {
      c: ['Logic', 'Memory', 'Syntax', 'Optimization', 'Security', 'Algorithms'],
      cpp: ['OOP', 'Templates', 'Performance', 'Concurrency', 'Design Patterns'],
      python: ['Data Science', 'Automation', 'Libraries', 'Web Logic', 'Async']
    };
    const topic = topics[lang][levelNum % topics[lang].length];
    
    return {
      title,
      description: `Advance your ${lang.toUpperCase()} skills with this ${category} level focusing on ${topic}.`,
      tutorial: `<h3>${title}</h3><p>This level explores advanced concepts in ${topic}. Programming at the ${category} level requires attention to detail and logic.</p><div class="code-block"><span class="comment">// Example for Level ${levelNum}</span>\n<span class="keyword">let</span> progress = <span class="number">${levelNum}</span>;</div>`,
      quiz: [
        { q: `What is the main focus of ${title}?`, opts: [topic, 'Something else', 'None', 'Basic syntax'], ans: 0 },
        { q: `This is a ${category} level?`, opts: ['True', 'False'], ans: 0 },
        { q: `Advanced ${lang.toUpperCase()} concepts include which of these?`, opts: [topic, 'Nothing', 'Hello World only', 'Comments only'], ans: 0 },
        { q: 'Can you solve this challenge?', opts: ['Yes', 'Maybe', 'I will try', 'Definitely'], ans: 3 }
      ]
    };
  }
};

// Populate fixedLevels with the original Level 1-10 content (Simplified for brevity in the generator pattern)
// In a real app, we'd move the hardcoded content here.
LearnovaData.fixedLevels.c = [
    { levelNumber: 1, title: 'Hello, World!', description: 'Learn the anatomy of a C program and print your first output.', tutorial: '<p>Every C program starts with a <code>main()</code> function.</p>', quiz: [{ q: 'Which function is the entry point?', opts: ['start()', 'main()'], ans: 1 }] },
    // ... add others or keep the getLevel logic as fallback
];

window.LearnovaData = LearnovaData;

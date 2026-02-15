import { v4 as uuidv4 } from 'uuid';

// ================== STRICT SCHEMA ==================

export type CompanySize = 'Startup' | 'Mid-size' | 'Enterprise';

export interface ExtractedSkills {
    coreCS: string[];
    languages: string[];
    web: string[];
    data: string[];
    cloud: string[];
    testing: string[];
    other: string[];
}

export interface CompanyIntel {
    name: string;
    industry: string;
    sizeCategory: CompanySize;
    hiringFocus: string;
}

export interface RoundMapEntry {
    roundTitle: string;
    focusAreas: string[];
    whyItMatters: string;
}

export interface ChecklistEntry {
    roundTitle: string;
    items: string[];
}

export interface PlanDayEntry {
    day: string;
    focus: string;
    tasks: string[];
}

export interface AnalysisResult {
    id: string;
    createdAt: string;
    updatedAt: string;
    company: string;
    role: string;
    jdText: string;
    extractedSkills: ExtractedSkills;
    skillConfidenceMap: Record<string, 'know' | 'practice'>;
    baseScore: number;
    finalScore: number;
    companyIntel: CompanyIntel;
    roundMapping: RoundMapEntry[];
    checklist: ChecklistEntry[];
    plan7Days: PlanDayEntry[];
    questions: string[];
}

// ================== SKILL KEYWORDS ==================

const SKILL_KEYWORDS: Record<keyof Omit<ExtractedSkills, 'other'>, string[]> = {
    coreCS: ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented', 'DBMS', 'Database Management', 'OS', 'Operating Systems', 'Networks', 'Computer Networks'],
    languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Golang', 'Ruby', 'Swift', 'Kotlin', 'Rust', 'PHP'],
    web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'API', 'GraphQL', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Vue', 'Angular'],
    data: ['SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 'Elasticsearch', 'Kafka'],
    cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'K8s', 'CI/CD', 'Jenkins', 'Linux', 'Bash', 'Shell', 'Terraform'],
    testing: ['Selenium', 'Cypress', 'Playwright', 'Jest', 'Mocha', 'JUnit', 'PyTest', 'TDD', 'BDD']
};

// ================== COMPANY HEURISTICS ==================

const ENTERPRISE_COMPANIES = [
    'google', 'amazon', 'microsoft', 'meta', 'apple', 'netflix', 'infosys', 'tcs',
    'wipro', 'hcl', 'cognizant', 'accenture', 'deloitte', 'ibm', 'oracle', 'samsung',
    'flipkart', 'paytm', 'uber', 'salesforce', 'adobe', 'intuit', 'paypal', 'goldman sachs',
    'jpmorgan', 'morgan stanley', 'capgemini', 'tech mahindra', 'mindtree', 'lti',
    'persistent', 'mphasis', 'virtusa', 'zoho', 'freshworks', 'thoughtworks',
    'atlassian', 'vmware', 'qualcomm', 'intel', 'cisco', 'dell'
];

const MIDSIZE_COMPANIES = [
    'razorpay', 'cred', 'meesho', 'swiggy', 'zomato', 'phonepe', 'slice', 'groww',
    'postman', 'browserstack', 'hasura', 'cleartax', 'chargebee', 'darwinbox',
    'unacademy', 'byju', 'vedantu', 'lenskart', 'nykaa', 'mamaearth', 'zerodha',
    'sharechat', 'dream11', 'dunzo', 'urban company'
];

const INDUSTRY_MAP: Record<string, string> = {
    'google': 'Internet & Search Technology', 'amazon': 'E-Commerce & Cloud', 'microsoft': 'Software & Cloud',
    'meta': 'Social Media & Technology', 'apple': 'Consumer Electronics & Software', 'netflix': 'Entertainment & Streaming',
    'infosys': 'IT Consulting & Services', 'tcs': 'IT Consulting & Services', 'wipro': 'IT Consulting & Services',
    'hcl': 'IT Consulting & Services', 'cognizant': 'IT Consulting & Services', 'accenture': 'Consulting & Technology Services',
    'flipkart': 'E-Commerce', 'paytm': 'Fintech', 'uber': 'Transportation Technology',
    'salesforce': 'Cloud CRM', 'adobe': 'Creative Software', 'razorpay': 'Fintech & Payments',
    'cred': 'Fintech', 'swiggy': 'Food Delivery', 'zomato': 'Food Delivery',
    'zoho': 'Enterprise SaaS', 'freshworks': 'Enterprise SaaS', 'phonepe': 'Fintech & Payments'
};

function inferCompanySize(company: string): CompanySize {
    const lower = company.toLowerCase().trim();
    if (!lower) return 'Startup';
    if (ENTERPRISE_COMPANIES.some(c => lower.includes(c))) return 'Enterprise';
    if (MIDSIZE_COMPANIES.some(c => lower.includes(c))) return 'Mid-size';
    return 'Startup';
}

function inferIndustry(company: string): string {
    const lower = company.toLowerCase().trim();
    for (const [key, val] of Object.entries(INDUSTRY_MAP)) {
        if (lower.includes(key)) return val;
    }
    return 'Technology Services';
}

function getHiringFocus(size: CompanySize): string {
    switch (size) {
        case 'Enterprise':
            return 'Structured DSA + core CS fundamentals. Expect online assessments, multiple technical rounds, and formal HR interviews. Focus on algorithmic problem solving, OOP design, and behavioral preparation.';
        case 'Mid-size':
            return 'Balanced approach — practical coding challenges combined with system design discussions. Stack-specific questions are common. Cultural fit matters more than at large enterprises.';
        case 'Startup':
            return 'Practical problem solving + stack depth. Expect hands-on coding tasks, project deep dives, and real-world system discussion. Move fast — startups value builders over theorists.';
    }
}

function generateCompanyIntel(company: string): CompanyIntel {
    const size = inferCompanySize(company);
    return {
        name: company || '',
        industry: inferIndustry(company),
        sizeCategory: size,
        hiringFocus: getHiringFocus(size)
    };
}

// ================== ROUND MAPPING ENGINE ==================

function generateRoundMapping(companySize: CompanySize, skills: ExtractedSkills): RoundMapEntry[] {
    const hasDSA = skills.coreCS.length > 0;
    const hasWeb = skills.web.length > 0;
    const hasDevOps = skills.cloud.length > 0;
    const hasData = skills.data.length > 0;
    const webSkills = skills.web.filter(s => ['React', 'Node.js', 'Vue', 'Angular', 'Next.js'].includes(s));

    if (companySize === 'Enterprise') {
        const rounds: RoundMapEntry[] = [
            {
                roundTitle: 'Round 1: Online Assessment',
                focusAreas: hasDSA
                    ? ['DSA (Arrays, Strings, Trees)', 'Aptitude', 'MCQs on Core CS']
                    : ['Aptitude', 'Logical Reasoning', 'Basic Coding MCQs'],
                whyItMatters: 'This is the screening gate. Most candidates are eliminated here. A strong DSA foundation and time management are critical. Practice timed coding problems.'
            },
            {
                roundTitle: 'Round 2: Technical Interview — DSA + Core CS',
                focusAreas: [
                    hasDSA ? 'Medium-hard DSA live coding' : 'Basic problem solving',
                    ...(hasData ? ['SQL queries'] : []),
                    'OOP concepts', 'DBMS normalization', 'OS scheduling'
                ],
                whyItMatters: 'The interviewer evaluates your thought process, not just the final answer. Explain your approach before coding. Handle edge cases. Discuss time/space complexity.'
            },
            {
                roundTitle: 'Round 3: Technical Interview — Projects + Stack',
                focusAreas: [
                    'Project deep dive',
                    ...(hasWeb ? ['React/Node architecture', 'API design'] : []),
                    ...(hasDevOps ? ['Deployment pipelines', 'Docker'] : []),
                    'System design basics'
                ],
                whyItMatters: 'This round tests real-world application. Know your projects inside-out — be ready to explain architecture decisions, trade-offs, and what you would improve.'
            },
            {
                roundTitle: 'Round 4: Managerial / HR',
                focusAreas: ['Behavioral questions', '"Why this company?"', 'Salary discussion', 'Team fit assessment'],
                whyItMatters: 'Often underestimated. Prepare STAR-format stories (Situation, Task, Action, Result) for leadership, conflict, and failure scenarios. Research the company culture.'
            }
        ];
        return rounds;
    }

    if (companySize === 'Mid-size') {
        return [
            {
                roundTitle: 'Round 1: Coding Challenge',
                focusAreas: hasDSA
                    ? ['DSA problems (medium difficulty)', 'Basic system design']
                    : ['Practical coding in preferred language'],
                whyItMatters: 'Mid-size companies test practical coding ability. Problems are often more realistic than pure DSA — expect API design, data transformation, or mini-project tasks.'
            },
            {
                roundTitle: 'Round 2: Technical Deep Dive',
                focusAreas: [
                    ...(hasWeb ? ['Frontend/backend architecture', 'State management'] : []),
                    ...(hasData ? ['Database design', 'Queries'] : []),
                    ...(hasDevOps ? ['CI/CD setup', 'Cloud deployment'] : []),
                    'Project walkthrough'
                ],
                whyItMatters: 'The interviewer wants to know you can build things. Walk through your best project, explain decisions, and discuss what you learned from mistakes.'
            },
            {
                roundTitle: 'Round 3: System Discussion + Culture Fit',
                focusAreas: ['High-level system design', 'Team collaboration', 'Growth mindset', 'Ownership mentality'],
                whyItMatters: 'Culture fit matters a lot in growing companies. Show that you can own problems end-to-end, collaborate well, and learn quickly. Be genuine.'
            }
        ];
    }

    // Startup
    return [
        {
            roundTitle: 'Round 1: Practical Coding Task',
            focusAreas: hasWeb
                ? [`Build a small feature using ${webSkills.join('/') || 'your stack'}`]
                : ['Hands-on coding task in any language'],
            whyItMatters: 'Startups want to see you build. This round often involves a take-home or live task. Focus on clean code, working solution, and good structure over perfection.'
        },
        {
            roundTitle: 'Round 2: System & Architecture Discussion',
            focusAreas: [
                'How you would design features',
                ...(hasData ? ['Database schema choices'] : []),
                ...(hasDevOps ? ['Deployment strategy'] : []),
                'API contracts', 'Error handling'
            ],
            whyItMatters: 'Founders and CTOs want builders who think about the whole picture. Discuss trade-offs, scaling considerations, and why you chose specific tools.'
        },
        {
            roundTitle: 'Round 3: Culture Fit + Founder Chat',
            focusAreas: ['Motivation', '"Why a startup?"', 'Ability to handle ambiguity', 'Learning speed', 'Ownership'],
            whyItMatters: 'At a startup, every hire shapes the culture. Show passion for the problem, willingness to wear multiple hats, and a strong bias for action.'
        }
    ];
}

// ================== HELPERS ==================

/** Flatten ExtractedSkills into a single string array */
export function flattenSkills(skills: ExtractedSkills): string[] {
    return [
        ...skills.coreCS,
        ...skills.languages,
        ...skills.web,
        ...skills.data,
        ...skills.cloud,
        ...skills.testing,
        ...skills.other
    ];
}

/** Convert ExtractedSkills to label->skills[] pairs for display */
export function skillsToGroups(skills: ExtractedSkills): { label: string; skills: string[] }[] {
    const map: { key: keyof ExtractedSkills; label: string }[] = [
        { key: 'coreCS', label: 'Core CS' },
        { key: 'languages', label: 'Languages' },
        { key: 'web', label: 'Web' },
        { key: 'data', label: 'Data' },
        { key: 'cloud', label: 'Cloud / DevOps' },
        { key: 'testing', label: 'Testing' },
        { key: 'other', label: 'Other' }
    ];
    return map.filter(m => skills[m.key].length > 0).map(m => ({ label: m.label, skills: skills[m.key] }));
}

// ================== MAIN ANALYZER ==================

export const analyzeJD = (company: string, role: string, jdText: string): AnalysisResult => {
    const lowerJD = jdText.toLowerCase();
    const now = new Date().toISOString();

    // 1. Skill Extraction
    const extractedSkills: ExtractedSkills = {
        coreCS: [], languages: [], web: [], data: [], cloud: [], testing: [], other: []
    };

    (Object.keys(SKILL_KEYWORDS) as (keyof typeof SKILL_KEYWORDS)[]).forEach(category => {
        const found = SKILL_KEYWORDS[category].filter(kw => lowerJD.includes(kw.toLowerCase()));
        extractedSkills[category] = [...new Set(found)];
    });

    // 2. Fallback if no skills detected
    const totalSkills = flattenSkills(extractedSkills).length;
    if (totalSkills === 0) {
        extractedSkills.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects'];
    }

    // 3. Readiness Score
    const categoriesDetected = (Object.values(extractedSkills) as string[][]).filter(a => a.length > 0).length;
    let baseScore = 35;
    baseScore += categoriesDetected * 5;
    if (company.trim()) baseScore += 10;
    if (role.trim()) baseScore += 10;
    if (jdText.length > 800) baseScore += 10;
    baseScore = Math.min(baseScore, 100);

    // 4. Confidence map — all "practice" by default
    const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
    flattenSkills(extractedSkills).forEach(skill => {
        skillConfidenceMap[skill] = 'practice';
    });

    // finalScore starts same as baseScore (lives are applied in UI)
    const finalScore = baseScore;

    // 5. Company Intel
    const companyIntel = generateCompanyIntel(company);

    // 6. Round Mapping
    const roundMapping = generateRoundMapping(companyIntel.sizeCategory, extractedSkills);

    // 7. Checklist
    const checklist: ChecklistEntry[] = [
        { roundTitle: 'Round 1: Aptitude / Basics', items: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Resume Walkthrough', 'Basic Behavioral Questions'] },
        { roundTitle: 'Round 2: DSA + Core CS', items: ['Array & String Manipulation', 'LinkedList & Trees', 'Time Complexity Analysis', 'OOP Principles (Polymorphism, Inheritance)', 'DBMS Normalization & SQL Queries'] },
        { roundTitle: 'Round 3: Tech Interview', items: ['Project Deep Dive', 'System Design Basics', 'API Design', 'Live Coding (1 question)', 'Tech Stack Specifics'] },
        { roundTitle: 'Round 4: Managerial / HR', items: ['Strength & Weaknesses', 'Why this role?', 'Salary Expectation', 'Team Conflict Resolution', 'Questions for the Interviewer'] }
    ];

    if (extractedSkills.web.length > 0) {
        checklist[2].items.push('Frontend Optimization', 'React/Node Event Loop');
    }
    if (extractedSkills.cloud.length > 0) {
        checklist[2].items.push('Deployment Pipelines', 'Containerization Concepts');
    }
    // Fallback checklist adjustments
    if (totalSkills === 0) {
        checklist[1].items = ['General coding exercises', 'Basic OOP concepts', 'Simple SQL queries', 'Problem decomposition'];
        checklist[2].items = ['Project walkthrough', 'Communication skills', 'Explaining your thought process'];
    }

    // 8. 7-Day Plan
    const plan7Days: PlanDayEntry[] = [
        { day: 'Day 1-2', focus: 'Foundations', tasks: ['Revise Core CS Concepts (OS, DBMS, CN)', 'Practice 10 Easy DSA Problems', 'Update Resume with Keywords'] },
        { day: 'Day 3-4', focus: 'Stack Deep Dive', tasks: ['Focus on Medium LeetCode Problems', 'Deep Dive into Tech Stack (React/Node/Java)', 'Build/Polish 1 Key Project'] },
        { day: 'Day 5', focus: 'System Design & Mock', tasks: ['System Design Basics (Scalability, Load Balancing)', 'Mock Interview (Peer or AI)', 'Review behavioral answers'] },
        { day: 'Day 6', focus: 'Mock Testing', tasks: ['Full mock test (timed)', 'Analyze weak areas from mock', 'Read engineering blogs'] },
        { day: 'Day 7', focus: 'Final Prep', tasks: ['Revision of notes', 'Rest & Mindset Preparation', 'Company Research'] }
    ];

    if (extractedSkills.web.length > 0) {
        plan7Days[1].tasks.push('Review React Hooks & Lifecycle');
    }
    // Fallback plan adjustments
    if (totalSkills === 0) {
        plan7Days[0].tasks = ['Review basic programming concepts', 'Practice simple coding problems', 'Update resume'];
        plan7Days[1].tasks = ['Study common interview patterns', 'Explore project ideas', 'Practice communication'];
    }

    // 9. 10 Likely Questions
    const questions: string[] = [
        "Tell me about yourself.",
        "Why do you want to join " + (company || "our company") + "?",
        "Explain your final year project.",
        "What is the difference between Process and Thread?",
        "Explain ACID properties in DBMS.",
        "How does a Hash Map work internally?"
    ];

    const allSkills = flattenSkills(extractedSkills);
    if (allSkills.some(s => s.toLowerCase().includes('react'))) questions.push("Explain Virtual DOM and Reconciliation in React.");
    if (allSkills.some(s => s.toLowerCase().includes('node'))) questions.push("How does Node.js handle concurrency (Event Loop)?");
    if (allSkills.some(s => s.toLowerCase().includes('sql'))) questions.push("Write a SQL query to find the 2nd highest salary.");
    if (allSkills.some(s => s.toLowerCase().includes('java'))) questions.push("Explain the difference between Interface and Abstract Class in Java.");
    if (allSkills.some(s => s.toLowerCase().includes('python'))) questions.push("How is memory managed in Python?");

    while (questions.length < 10) {
        questions.push("Describe a challenging bug you fixed.");
    }

    // Fallback questions if no skills
    if (totalSkills === 0) {
        questions.length = 0;
        questions.push(
            "Tell me about yourself.",
            "Walk me through a project you are proud of.",
            "What is the difference between Stack and Queue?",
            "Explain the concept of time complexity.",
            "What are the SOLID principles?",
            "Tell me about a time you worked in a team.",
            "How do you handle tight deadlines?",
            "What is your greatest strength?",
            "Where do you see yourself in 5 years?",
            "Do you have any questions for us?"
        );
    }

    return {
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
        company: company || '',
        role: role || '',
        jdText,
        extractedSkills,
        skillConfidenceMap,
        baseScore,
        finalScore,
        companyIntel,
        roundMapping,
        checklist,
        plan7Days,
        questions: questions.slice(0, 10)
    };
};

// ================== STORAGE ==================

const STORAGE_KEY = 'placement_readiness_history';

export const saveAnalysis = (result: AnalysisResult) => {
    const history = getHistory();
    history.unshift(result);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getHistory = (): AnalysisResult[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return [];
        // Filter out corrupted entries (must have id + createdAt at minimum)
        return parsed.filter((item: unknown) => {
            if (typeof item !== 'object' || item === null) return false;
            const entry = item as Record<string, unknown>;
            return typeof entry.id === 'string' && typeof entry.createdAt === 'string';
        }) as AnalysisResult[];
    } catch {
        return [];
    }
};

export const getCorruptedCount = (): number => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return 0;
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return 0;
        const total = parsed.length;
        const valid = parsed.filter((item: unknown) => {
            if (typeof item !== 'object' || item === null) return false;
            const entry = item as Record<string, unknown>;
            return typeof entry.id === 'string' && typeof entry.createdAt === 'string';
        }).length;
        return total - valid;
    } catch {
        return 0;
    }
};

export const getAnalysis = (id: string): AnalysisResult | null => {
    const history = getHistory();
    return history.find(item => item.id === id) || null;
};

export const updateAnalysis = (updated: AnalysisResult) => {
    const history = getHistory();
    const idx = history.findIndex(item => item.id === updated.id);
    if (idx !== -1) {
        history[idx] = { ...updated, updatedAt: new Date().toISOString() };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
};

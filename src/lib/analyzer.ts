import { v4 as uuidv4 } from 'uuid';

export type SkillCategory = 'Core CS' | 'Languages' | 'Web' | 'Data' | 'Cloud/DevOps' | 'Testing';

export interface Skill {
    name: string;
    category: SkillCategory;
}

export type CompanySize = 'Startup' | 'Mid-size' | 'Enterprise';

export interface CompanyIntel {
    name: string;
    industry: string;
    sizeCategory: CompanySize;
    hiringFocus: string;
}

export interface RoundMapEntry {
    name: string;
    focus: string;
    whyItMatters: string;
}

export interface AnalysisResult {
    id: string;
    createdAt: string;
    company: string;
    role: string;
    jdText: string;
    extractedSkills: { category: string; skills: string[] }[];
    readinessScore: number;
    baseReadinessScore: number;
    skillConfidenceMap: Record<string, 'know' | 'practice'>;
    checklist: { round: string; items: string[] }[];
    plan: { day: string; tasks: string[] }[];
    questions: string[];
    companyIntel: CompanyIntel;
    roundMapping: RoundMapEntry[];
}

const SKILL_KEYWORDS: Record<SkillCategory, string[]> = {
    'Core CS': ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented', 'DBMS', 'Database Management', 'OS', 'Operating Systems', 'Networks', 'Computer Networks'],
    'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Golang', 'Ruby', 'Swift', 'Kotlin', 'Rust', 'PHP'],
    'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'API', 'GraphQL', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Vue', 'Angular'],
    'Data': ['SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 'Elasticsearch', 'Kafka'],
    'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'K8s', 'CI/CD', 'Jenkins', 'Linux', 'Bash', 'Shell', 'Terraform'],
    'Testing': ['Selenium', 'Cypress', 'Playwright', 'Jest', 'Mocha', 'JUnit', 'PyTest', 'TDD', 'BDD']
};

// --- Company Intel Heuristics ---

const ENTERPRISE_COMPANIES = [
    'google', 'amazon', 'microsoft', 'meta', 'apple', 'netflix', 'infosys', 'tcs',
    'wipro', 'hcl', 'cognizant', 'accenture', 'deloitte', 'ibm', 'oracle', 'samsung',
    'flipkart', 'paytm', 'uber', 'salesforce', 'adobe', 'intuit', 'paypal', 'Goldman Sachs',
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
        name: company || 'Unknown Company',
        industry: inferIndustry(company),
        sizeCategory: size,
        hiringFocus: getHiringFocus(size)
    };
}

// --- Round Mapping Engine ---

function generateRoundMapping(
    companySize: CompanySize,
    extractedSkills: { category: string; skills: string[] }[]
): RoundMapEntry[] {
    const categories = extractedSkills.map(s => s.category);
    const hasDSA = categories.includes('Core CS');
    const hasWeb = categories.includes('Web');
    const hasDevOps = categories.includes('Cloud/DevOps');
    const hasData = categories.includes('Data');
    const skillList = extractedSkills.flatMap(s => s.skills);

    if (companySize === 'Enterprise') {
        const rounds: RoundMapEntry[] = [
            {
                name: 'Round 1: Online Assessment',
                focus: hasDSA
                    ? 'DSA (Arrays, Strings, Trees) + Aptitude + MCQs on Core CS'
                    : 'Aptitude, Logical Reasoning, Basic Coding MCQs',
                whyItMatters: 'This is the screening gate. Most candidates are eliminated here. A strong DSA foundation and time management are critical. Practice timed coding problems.'
            },
            {
                name: 'Round 2: Technical Interview — DSA + Core CS',
                focus: `Live coding (${hasDSA ? 'medium-hard DSA' : 'basic problem solving'}), ${hasData ? 'SQL queries, ' : ''}OOP concepts, DBMS normalization, OS scheduling`,
                whyItMatters: 'The interviewer evaluates your thought process, not just the final answer. Explain your approach before coding. Handle edge cases. Discuss time/space complexity.'
            },
            {
                name: 'Round 3: Technical Interview — Projects + Stack',
                focus: `Project deep dive, ${hasWeb ? 'React/Node architecture, API design, ' : ''}${hasDevOps ? 'deployment pipelines, Docker, ' : ''}system design basics`,
                whyItMatters: 'This round tests real-world application. Know your projects inside-out — be ready to explain architecture decisions, trade-offs, and what you would improve.'
            },
            {
                name: 'Round 4: Managerial / HR',
                focus: 'Behavioral questions, "Why this company?", salary discussion, team fit assessment',
                whyItMatters: 'Often underestimated. Prepare STAR-format stories (Situation, Task, Action, Result) for leadership, conflict, and failure scenarios. Research the company culture.'
            }
        ];

        // Add optional round for large tech companies with system design
        if (skillList.some(s => ['AWS', 'Docker', 'Kubernetes', 'GCP', 'Azure'].includes(s))) {
            rounds.splice(3, 0, {
                name: 'Round 3.5: System Design (Optional)',
                focus: 'Scalable systems, load balancing, database design, microservices, caching strategies',
                whyItMatters: 'For senior roles or top-tier companies. Even if brief, showing system thinking sets you apart. Draw diagrams, discuss trade-offs, mention real tools.'
            });
        }

        return rounds;
    }

    if (companySize === 'Mid-size') {
        return [
            {
                name: 'Round 1: Coding Challenge',
                focus: hasDSA
                    ? 'DSA problems (medium difficulty) + basic system design'
                    : `Practical coding in ${skillList.slice(0, 3).join(', ') || 'preferred language'}`,
                whyItMatters: 'Mid-size companies test practical coding ability. Problems are often more realistic than pure DSA — expect API design, data transformation, or mini-project tasks.'
            },
            {
                name: 'Round 2: Technical Deep Dive',
                focus: `${hasWeb ? 'Frontend/backend architecture, state management, ' : ''}${hasData ? 'database design, queries, ' : ''}${hasDevOps ? 'CI/CD setup, cloud deployment, ' : ''}project walkthrough`,
                whyItMatters: 'The interviewer wants to know you can build things. Walk through your best project, explain decisions, and discuss what you learned from mistakes.'
            },
            {
                name: 'Round 3: System Discussion + Culture Fit',
                focus: 'High-level system design, team collaboration, growth mindset, ownership mentality',
                whyItMatters: 'Culture fit matters a lot in growing companies. Show that you can own problems end-to-end, collaborate well, and learn quickly. Be genuine.'
            }
        ];
    }

    // Startup
    return [
        {
            name: 'Round 1: Practical Coding Task',
            focus: hasWeb
                ? `Build a small feature using ${skillList.filter(s => ['React', 'Node.js', 'Vue', 'Angular', 'Next.js'].includes(s)).join('/') || 'your stack'}`
                : `Hands-on coding task in ${skillList.slice(0, 3).join(', ') || 'any language'}`,
            whyItMatters: 'Startups want to see you build. This round often involves a take-home or live task. Focus on clean code, working solution, and good structure over perfection.'
        },
        {
            name: 'Round 2: System & Architecture Discussion',
            focus: `How you would design features, ${hasData ? 'database schema choices, ' : ''}${hasDevOps ? 'deployment strategy, ' : ''}API contracts, error handling`,
            whyItMatters: 'Founders and CTOs want builders who think about the whole picture. Discuss trade-offs, scaling considerations, and why you chose specific tools.'
        },
        {
            name: 'Round 3: Culture Fit + Founder Chat',
            focus: 'Motivation, "why a startup?", ability to handle ambiguity, learning speed, ownership',
            whyItMatters: 'At a startup, every hire shapes the culture. Show passion for the problem, willingness to wear multiple hats, and a strong bias for action.'
        }
    ];
}

// --- Main Analyzer ---

export const analyzeJD = (company: string, role: string, jdText: string): AnalysisResult => {
    const extractedSkills: { category: string; skills: string[] }[] = [];
    let totalSkillsFound = 0;
    const lowerJD = jdText.toLowerCase();

    // 1. Skill Extraction
    Object.entries(SKILL_KEYWORDS).forEach(([category, keywords]) => {
        const found = keywords.filter(keyword => lowerJD.includes(keyword.toLowerCase()));
        if (found.length > 0) {
            extractedSkills.push({ category, skills: [...new Set(found)] });
            totalSkillsFound += found.length;
        }
    });

    if (extractedSkills.length === 0) {
        extractedSkills.push({ category: 'General', skills: ['General fresher stack'] });
    }

    // 2. Readiness Score
    let score = 35;
    score += extractedSkills.length * 5;
    if (company.trim()) score += 10;
    if (role.trim()) score += 10;
    if (jdText.length > 800) score += 10;
    score = Math.min(score, 100);

    // 3. Company Intel
    const companyIntel = generateCompanyIntel(company);

    // 4. Round Mapping
    const roundMapping = generateRoundMapping(companyIntel.sizeCategory, extractedSkills);

    // 5. Round-wise Checklist
    const checklist = [
        { round: 'Round 1: Aptitude / Basics', items: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Resume Walkthrough', 'Basic Behavioral Questions'] },
        { round: 'Round 2: DSA + Core CS', items: ['Array & String Manipulation', 'LinkedList & Trees', 'Time Complexity Analysis', 'OOP Principles (Polymorphism, Inheritance)', 'DBMS Normalization & SQL Queries'] },
        { round: 'Round 3: Tech Interview', items: ['Project Deep Dive', 'System Design Basics', 'API Design', 'Live Coding (1 question)', 'Tech Stack Specifics'] },
        { round: 'Round 4: Managerial / HR', items: ['Strength & Weaknesses', 'Why this role?', 'Salary Expectation', 'Team Conflict Resolution', 'Questions for the Interviewer'] }
    ];

    if (extractedSkills.some(s => s.category === 'Web')) {
        checklist[2].items.push('Frontend Optimization');
        checklist[2].items.push('React/Node Event Loop');
    }
    if (extractedSkills.some(s => s.category === 'Cloud/DevOps')) {
        checklist[2].items.push('Deployment Pipelines');
        checklist[2].items.push('Containerization Concepts');
    }

    // 6. 7-Day Plan
    const plan = [
        { day: 'Day 1-2', tasks: ['Revise Core CS Concepts (OS, DBMS, CN)', 'Practice 10 Easy DSA Problems', 'Update Resume with Keywords'] },
        { day: 'Day 3-4', tasks: ['Focus on Medium LeetCode Problems', 'Deep Dive into Tech Stack (React/Node/Java)', 'Build/Polish 1 Key Project'] },
        { day: 'Day 5', tasks: ['System Design Basics (Scalability, Load Balancing)', 'Mock Interview (Peer or AI)', 'Review behavioral answers'] },
        { day: 'Day 6', tasks: ['Full mock test (timed)', 'Analyze weak areas from mock', 'Read extraction engineering blogs'] },
        { day: 'Day 7', tasks: ['Revision of notes', 'Rest & Mindset Preparation', 'Company Research'] }
    ];

    if (extractedSkills.some(s => s.category === 'Web')) {
        plan[1].tasks.push('Review React Hooks & Lifecycle');
    }

    // 7. 10 Likely Questions
    const questions = [
        "Tell me about yourself.",
        "Why do you want to join " + (company || "our company") + "?",
        "Explain your final year project.",
        "What is the difference between Process and Thread?",
        "Explain ACID properties in DBMS.",
        "How does a Hash Map work internally?"
    ];

    const skillFlatList = extractedSkills.flatMap(s => s.skills);

    if (skillFlatList.some(s => s.toLowerCase().includes('react'))) questions.push("Explain Virtual DOM and Reconciliation in React.");
    if (skillFlatList.some(s => s.toLowerCase().includes('node'))) questions.push("How does Node.js handle concurrency (Event Loop)?");
    if (skillFlatList.some(s => s.toLowerCase().includes('sql'))) questions.push("Write a SQL query to find the 2nd highest salary.");
    if (skillFlatList.some(s => s.toLowerCase().includes('java'))) questions.push("Explain the difference between Interface and Abstract Class in Java.");
    if (skillFlatList.some(s => s.toLowerCase().includes('python'))) questions.push("How is memory managed in Python?");

    while (questions.length < 10) {
        questions.push("Describe a challenging bug you fixed.");
    }

    // Initialize all skills as "practice" by default
    const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
    extractedSkills.flatMap(s => s.skills).forEach(skill => {
        skillConfidenceMap[skill] = 'practice';
    });

    return {
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        company,
        role,
        jdText,
        extractedSkills,
        readinessScore: score,
        baseReadinessScore: score,
        skillConfidenceMap,
        checklist,
        plan,
        questions: questions.slice(0, 10),
        companyIntel,
        roundMapping
    };
};

export const saveAnalysis = (result: AnalysisResult) => {
    const history = getHistory();
    history.unshift(result);
    localStorage.setItem('placement_readiness_history', JSON.stringify(history));
};

export const getHistory = (): AnalysisResult[] => {
    const stored = localStorage.getItem('placement_readiness_history');
    return stored ? JSON.parse(stored) : [];
};

export const getAnalysis = (id: string): AnalysisResult | null => {
    const history = getHistory();
    return history.find(item => item.id === id) || null;
};

export const updateAnalysis = (updated: AnalysisResult) => {
    const history = getHistory();
    const idx = history.findIndex(item => item.id === updated.id);
    if (idx !== -1) {
        history[idx] = updated;
        localStorage.setItem('placement_readiness_history', JSON.stringify(history));
    }
};

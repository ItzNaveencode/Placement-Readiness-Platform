import { v4 as uuidv4 } from 'uuid';

export type SkillCategory = 'Core CS' | 'Languages' | 'Web' | 'Data' | 'Cloud/DevOps' | 'Testing';

export interface Skill {
    name: string;
    category: SkillCategory;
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
}

const SKILL_KEYWORDS: Record<SkillCategory, string[]> = {
    'Core CS': ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented', 'DBMS', 'Database Management', 'OS', 'Operating Systems', 'Networks', 'Computer Networks'],
    'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Golang', 'Ruby', 'Swift', 'Kotlin', 'Rust', 'PHP'],
    'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'API', 'GraphQL', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Vue', 'Angular'],
    'Data': ['SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 'Elasticsearch', 'Kafka'],
    'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'K8s', 'CI/CD', 'Jenkins', 'Linux', 'Bash', 'Shell', 'Terraform'],
    'Testing': ['Selenium', 'Cypress', 'Playwright', 'Jest', 'Mocha', 'JUnit', 'PyTest', 'TDD', 'BDD']
};

export const analyzeJD = (company: string, role: string, jdText: string): AnalysisResult => {
    const extractedSkills: { category: string; skills: string[] }[] = [];
    let totalSkillsFound = 0;
    const lowerJD = jdText.toLowerCase();

    // 1. Skill Extraction
    Object.entries(SKILL_KEYWORDS).forEach(([category, keywords]) => {
        const found = keywords.filter(keyword => lowerJD.includes(keyword.toLowerCase()));
        if (found.length > 0) {
            extractedSkills.push({ category, skills: [...new Set(found)] }); // Remove duplicates
            totalSkillsFound += found.length;
        }
    });

    if (extractedSkills.length === 0) {
        extractedSkills.push({ category: 'General', skills: ['General fresher stack'] });
    }

    // 3. Readiness Score
    let score = 35;
    score += extractedSkills.length * 5; // +5 per category present
    if (company.trim()) score += 10;
    if (role.trim()) score += 10;
    if (jdText.length > 800) score += 10;
    score = Math.min(score, 100);

    // 2B. Round-wise Checklist
    const checklist = [
        { round: 'Round 1: Aptitude / Basics', items: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Resume Walkthrough', 'Basic Behavioral Questions'] },
        { round: 'Round 2: DSA + Core CS', items: ['Array & String Manipulation', 'LinkedList & Trees', 'Time Complexity Analysis', 'OOP Principles (Polymorphism, Inheritance)', 'DBMS Normalization & SQL Queries'] },
        { round: 'Round 3: Tech Interview', items: ['Project Deep Dive', 'System Design Basics', 'API Design', 'Live Coding (1 question)', 'Tech Stack Specifics'] },
        { round: 'Round 4: Managerial / HR', items: ['Strength & Weaknesses', 'Why this role?', 'Salary Expectation', 'Team Conflict Resolution', 'Questions for the Interviewer'] }
    ];

    // Customize based on skills
    if (extractedSkills.some(s => s.category === 'Web')) {
        checklist[2].items.push('Frontend Optimization');
        checklist[2].items.push('React/Node Event Loop');
    }
    if (extractedSkills.some(s => s.category === 'Cloud/DevOps')) {
        checklist[2].items.push('Deployment Pipelines');
        checklist[2].items.push('Containerization Concepts');
    }


    // 2C. 7-Day Plan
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

    // 2D. 10 Likely Questions
    const questions = [
        "Tell me about yourself.",
        "Why do you want to join " + (company || "our company") + "?",
        "Explain your final year project.",
        "What is the difference between Process and Thread?", // Default Core CS
        "Explain ACID properties in DBMS.",
        "How does a Hash Map work internally?"
    ];

    const skillFlatList = extractedSkills.flatMap(s => s.skills);

    if (skillFlatList.some(s => s.toLowerCase().includes('react'))) questions.push("Explain Virtual DOM and Reconciliation in React.");
    if (skillFlatList.some(s => s.toLowerCase().includes('node'))) questions.push("How does Node.js handle concurrency (Event Loop)?");
    if (skillFlatList.some(s => s.toLowerCase().includes('sql'))) questions.push("Write a SQL query to find the 2nd highest salary.");
    if (skillFlatList.some(s => s.toLowerCase().includes('java'))) questions.push("Explain the difference between Interface and Abstract Class in Java.");
    if (skillFlatList.some(s => s.toLowerCase().includes('python'))) questions.push("How is memory managed in Python?");

    // Fill up to 10 with generics if needed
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
        questions: questions.slice(0, 10)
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

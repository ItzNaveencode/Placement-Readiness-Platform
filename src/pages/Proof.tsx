import { useState, useEffect, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { CheckCircle2, Circle, ExternalLink, Copy, Check, AlertTriangle, Rocket, Link2, Github, Globe, Trophy } from 'lucide-react';

const SUBMISSION_KEY = 'prp_final_submission';
const CHECKLIST_KEY = 'placement_readiness_test_checklist';
const HISTORY_KEY = 'placement_readiness_history';

interface SubmissionLinks {
    lovableLink: string;
    githubLink: string;
    deployedLink: string;
}

// 8 steps in the platform build pipeline
const STEPS = [
    { id: 1, label: 'Project Setup & Design System', description: 'Vite + React + TypeScript scaffold with premium UI' },
    { id: 2, label: 'Dashboard & Navigation', description: 'Sidebar layout, routing, responsive shell' },
    { id: 3, label: 'Practice Area', description: 'Practice page scaffold' },
    { id: 4, label: 'JD Heuristic Analyzer', description: 'Skill extraction, scoring engine, results page, history' },
    { id: 5, label: 'Interactive Results & Export', description: 'Skill toggles, live score, copy/download tools' },
    { id: 6, label: 'Company Intel + Round Mapping', description: 'Heuristic company detection, dynamic interview timeline' },
    { id: 7, label: 'Data Model Hardening', description: 'Strict schema, validation, edge cases, corruption handling' },
    { id: 8, label: 'Test Checklist + Ship Lock', description: '10-item quality gate, ship route lock' },
];

const TEST_IDS = [
    'jd_required', 'short_jd', 'skills_grouped', 'round_mapping',
    'score_deterministic', 'toggle_score', 'persist_refresh',
    'history_works', 'export_correct', 'no_console_errors'
];

function isValidUrl(url: string): boolean {
    if (!url.trim()) return false;
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

export const Proof = () => {
    const [links, setLinks] = useState<SubmissionLinks>({ lovableLink: '', githubLink: '', deployedLink: '' });
    const [copied, setCopied] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof SubmissionLinks, string>>>({});

    // Load saved links
    useEffect(() => {
        try {
            const stored = localStorage.getItem(SUBMISSION_KEY);
            if (stored) setLinks(JSON.parse(stored));
        } catch { /* ignore */ }
    }, []);

    // Save links on change
    const updateLink = (key: keyof SubmissionLinks, value: string) => {
        const updated = { ...links, [key]: value };
        setLinks(updated);
        localStorage.setItem(SUBMISSION_KEY, JSON.stringify(updated));
        // Clear error on edit
        if (errors[key]) {
            setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
        }
    };

    // Validate all links
    const validateLinks = useCallback((): boolean => {
        const newErrors: Partial<Record<keyof SubmissionLinks, string>> = {};
        if (!links.lovableLink.trim()) newErrors.lovableLink = 'Required';
        else if (!isValidUrl(links.lovableLink)) newErrors.lovableLink = 'Must start with http:// or https://';

        if (!links.githubLink.trim()) newErrors.githubLink = 'Required';
        else if (!isValidUrl(links.githubLink)) newErrors.githubLink = 'Must start with http:// or https://';

        if (!links.deployedLink.trim()) newErrors.deployedLink = 'Required';
        else if (!isValidUrl(links.deployedLink)) newErrors.deployedLink = 'Must start with http:// or https://';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [links]);

    // Step completion checks
    const getStepStatuses = (): boolean[] => {
        // Steps 1-3: Always completed (they exist in the app)
        // Step 4: Has history entries
        // Step 5-7: History exists (features built on top)
        // Step 8: Checklist page exists
        let hasHistory = false;
        try {
            const hist = localStorage.getItem(HISTORY_KEY);
            if (hist) {
                const parsed = JSON.parse(hist);
                hasHistory = Array.isArray(parsed) && parsed.length > 0;
            }
        } catch { /* ignore */ }

        return [
            true,         // Step 1: Setup
            true,         // Step 2: Dashboard
            true,         // Step 3: Practice
            hasHistory,   // Step 4: Analyzer (need at least 1 analysis)
            hasHistory,   // Step 5: Interactive results
            hasHistory,   // Step 6: Company intel
            true,         // Step 7: Data hardening (code-level)
            true,         // Step 8: Test checklist (page exists)
        ];
    };

    const stepStatuses = getStepStatuses();
    const stepsCompleted = stepStatuses.filter(Boolean).length;

    // Checklist completion
    const getChecklistPassed = (): number => {
        try {
            const stored = localStorage.getItem(CHECKLIST_KEY);
            if (!stored) return 0;
            const checks = JSON.parse(stored) as Record<string, boolean>;
            return TEST_IDS.filter(id => checks[id]).length;
        } catch { return 0; }
    };
    const checklistPassed = getChecklistPassed();

    // Links valid
    const allLinksValid = isValidUrl(links.lovableLink) && isValidUrl(links.githubLink) && isValidUrl(links.deployedLink);

    // SHIPPED status
    const isShipped = stepsCompleted === 8 && checklistPassed === 10 && allLinksValid;

    // Copy submission
    const copySubmission = () => {
        if (!validateLinks()) return;

        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovableLink}
GitHub Repository: ${links.githubLink}
Live Deployment: ${links.deployedLink}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const LinkInput = ({ label, icon: Icon, field, placeholder }: {
        label: string; icon: React.ElementType; field: keyof SubmissionLinks; placeholder: string;
    }) => (
        <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
                <Icon className="w-4 h-4 text-gray-400" />
                {label}
            </label>
            <input
                type="url"
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm font-mono ${errors[field] ? 'border-red-300 bg-red-50/30' : 'border-gray-300'
                    }`}
                placeholder={placeholder}
                value={links[field]}
                onChange={(e) => updateLink(field, e.target.value)}
            />
            {errors[field] && (
                <p className="text-xs text-red-600 mt-1">{errors[field]}</p>
            )}
            {links[field] && isValidUrl(links[field]) && (
                <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Valid URL
                </p>
            )}
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto pb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Proof & Submission</h1>
            <p className="text-gray-500 mb-8">Finalize your project links and verify all requirements are met.</p>

            {/* Status Badge */}
            <div className={`flex items-center gap-3 p-5 mb-8 rounded-xl border-2 ${isShipped
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-gray-200 bg-gray-50'
                }`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isShipped ? 'bg-emerald-100' : 'bg-gray-200'
                    }`}>
                    {isShipped ? <Rocket className="w-6 h-6 text-emerald-600" /> : <Circle className="w-6 h-6 text-gray-400" />}
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <p className="text-lg font-bold text-gray-900">Project Status:</p>
                        <span className={`px-3 py-0.5 rounded-full text-sm font-bold ${isShipped ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                            {isShipped ? '🚀 Shipped' : '⏳ In Progress'}
                        </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                        Steps: {stepsCompleted}/8 · Tests: {checklistPassed}/10 · Links: {allLinksValid ? '3/3' : `${[links.lovableLink, links.githubLink, links.deployedLink].filter(l => isValidUrl(l)).length}/3`}
                    </p>
                </div>
            </div>

            {/* Section A: Step Completion Overview */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-amber-500" />
                        Step Completion Overview
                    </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-gray-100">
                    {STEPS.map((step, idx) => {
                        const completed = stepStatuses[idx];
                        return (
                            <div key={step.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                                {completed ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                ) : (
                                    <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className={`text-sm font-medium ${completed ? 'text-gray-900' : 'text-gray-400'}`}>
                                        Step {step.id}: {step.label}
                                    </p>
                                    <p className="text-xs text-gray-400 truncate">{step.description}</p>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${completed ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-400'
                                    }`}>
                                    {completed ? 'Completed' : 'Pending'}
                                </span>
                            </div>
                        );
                    })}
                </CardContent>
            </Card>

            {/* Section B: Artifact Inputs */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ExternalLink className="w-5 h-5 text-indigo-600" />
                        Artifact Links <span className="text-xs text-red-400 font-normal ml-1">(required for Ship)</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                    <LinkInput
                        label="Lovable Project Link"
                        icon={Link2}
                        field="lovableLink"
                        placeholder="https://lovable.dev/projects/..."
                    />
                    <LinkInput
                        label="GitHub Repository Link"
                        icon={Github}
                        field="githubLink"
                        placeholder="https://github.com/username/repo"
                    />
                    <LinkInput
                        label="Deployed URL"
                        icon={Globe}
                        field="deployedLink"
                        placeholder="https://your-app.vercel.app"
                    />
                </CardContent>
            </Card>

            {/* Copy Final Submission */}
            <Card className="mb-6">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-1">Final Submission Export</h3>
                            <p className="text-xs text-gray-500">Copy formatted submission text with all links and capabilities.</p>
                        </div>
                        <button
                            onClick={copySubmission}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${copied
                                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                }`}
                        >
                            {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Final Submission</>}
                        </button>
                    </div>
                </CardContent>
            </Card>

            {/* Requirements Warning */}
            {!isShipped && (
                <div className="flex items-start gap-3 p-4 mb-6 bg-amber-50 border border-amber-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-amber-900">Not yet shipped.</p>
                        <ul className="text-xs text-amber-700 mt-1 space-y-0.5">
                            {stepsCompleted < 8 && <li>• Complete all 8 steps ({8 - stepsCompleted} remaining)</li>}
                            {checklistPassed < 10 && <li>• Pass all 10 test checklist items ({10 - checklistPassed} remaining)</li>}
                            {!allLinksValid && <li>• Provide all 3 valid proof links</li>}
                        </ul>
                    </div>
                </div>
            )}

            {/* Shipped Celebration */}
            {isShipped && (
                <Card className="border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50">
                    <CardContent className="py-12 text-center">
                        <div className="text-5xl mb-6">🏆</div>
                        <h2 className="text-2xl font-bold text-emerald-900 mb-4">You built a real product.</h2>
                        <div className="max-w-md mx-auto space-y-2">
                            <p className="text-gray-700">Not a tutorial. Not a clone.</p>
                            <p className="text-gray-700">A structured tool that solves a real problem.</p>
                        </div>
                        <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-emerald-100 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-bold text-emerald-800">This is your proof of work.</span>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

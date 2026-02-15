import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { CheckCircle2, Circle, AlertTriangle, RotateCcw, Shield, HelpCircle } from 'lucide-react';

const STORAGE_KEY = 'placement_readiness_test_checklist';

interface TestItem {
    id: string;
    label: string;
    hint: string;
}

const TEST_ITEMS: TestItem[] = [
    { id: 'jd_required', label: 'JD required validation works', hint: 'Go to /assessments, leave JD empty → button must be disabled. Click it → nothing happens.' },
    { id: 'short_jd', label: 'Short JD warning shows for <200 chars', hint: 'Type less than 200 chars in JD → amber warning should appear below the textarea.' },
    { id: 'skills_grouped', label: 'Skills extraction groups correctly', hint: 'Paste a JD with Java, React, SQL → results should show Languages, Web, Data categories.' },
    { id: 'round_mapping', label: 'Round mapping changes based on company + skills', hint: 'Try "TCS" (Enterprise, 4 rounds) vs "NovaTech" (Startup, 3 rounds).' },
    { id: 'score_deterministic', label: 'Score calculation is deterministic', hint: 'Analyze the same JD twice → both entries must have the same baseScore.' },
    { id: 'toggle_score', label: 'Skill toggles update score live', hint: 'On results page, click a skill tag → score ring should change in real-time.' },
    { id: 'persist_refresh', label: 'Changes persist after refresh', hint: 'Toggle a skill to "know" → refresh the page → that skill must still be green ✓.' },
    { id: 'history_works', label: 'History saves and loads correctly', hint: 'Analyze a JD → go to History → entry must appear with correct company and score.' },
    { id: 'export_correct', label: 'Export buttons copy the correct content', hint: 'Click "Copy 7-day plan" → paste in a text editor → must show structured plan text.' },
    { id: 'no_console_errors', label: 'No console errors on core pages', hint: 'Open DevTools → Console → visit /dashboard, /assessments, /results, /resources → zero errors.' },
];

export const TestChecklist = () => {
    const [checks, setChecks] = useState<Record<string, boolean>>({});
    const [expandedHint, setExpandedHint] = useState<string | null>(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) setChecks(JSON.parse(stored));
        } catch { /* ignore */ }
    }, []);

    const saveChecks = (updated: Record<string, boolean>) => {
        setChecks(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    const toggleCheck = (id: string) => {
        const updated = { ...checks, [id]: !checks[id] };
        saveChecks(updated);
    };

    const resetAll = () => {
        saveChecks({});
        setExpandedHint(null);
    };

    const passedCount = TEST_ITEMS.filter(t => checks[t.id]).length;
    const allPassed = passedCount === TEST_ITEMS.length;

    const progressPercent = (passedCount / TEST_ITEMS.length) * 100;

    return (
        <div className="max-w-3xl mx-auto pb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Checklist</h1>
            <p className="text-gray-500 mb-8">Verify every feature works before shipping. All 10 tests must pass.</p>

            {/* Summary Card */}
            <Card className={`mb-8 ${allPassed ? 'border-emerald-300 bg-emerald-50/30' : 'border-amber-200'}`}>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${allPassed ? 'bg-emerald-100' : 'bg-amber-100'}`}>
                                <Shield className={`w-6 h-6 ${allPassed ? 'text-emerald-600' : 'text-amber-600'}`} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">
                                    Tests Passed: <span className={allPassed ? 'text-emerald-600' : 'text-amber-600'}>{passedCount} / {TEST_ITEMS.length}</span>
                                </p>
                                {!allPassed && (
                                    <p className="text-sm text-amber-700 font-medium mt-0.5">Fix issues before shipping.</p>
                                )}
                                {allPassed && (
                                    <p className="text-sm text-emerald-700 font-medium mt-0.5">All tests passed. Ready to ship! 🚀</p>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={resetAll}
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-gray-200 text-gray-500 hover:text-red-600 hover:border-red-200 transition-all"
                        >
                            <RotateCcw className="w-3.5 h-3.5" /> Reset checklist
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ease-out ${allPassed ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Test Items */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                        Pre-Ship Quality Checklist
                    </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-gray-100">
                    {TEST_ITEMS.map((item, idx) => {
                        const isChecked = !!checks[item.id];
                        const isHintOpen = expandedHint === item.id;
                        return (
                            <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                                <div className="flex items-start gap-3">
                                    <button
                                        onClick={() => toggleCheck(item.id)}
                                        className="mt-0.5 flex-shrink-0 transition-transform duration-200 hover:scale-110"
                                    >
                                        {isChecked ? (
                                            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                                        ) : (
                                            <Circle className="w-6 h-6 text-gray-300 hover:text-gray-400" />
                                        )}
                                    </button>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className={`text-sm font-medium transition-colors ${isChecked ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                                <span className="text-xs text-gray-400 font-normal mr-2">#{idx + 1}</span>
                                                {item.label}
                                            </p>
                                            <button
                                                onClick={() => setExpandedHint(isHintOpen ? null : item.id)}
                                                className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-700 transition-colors ml-2"
                                            >
                                                <HelpCircle className="w-3.5 h-3.5" />
                                                {isHintOpen ? 'Hide' : 'How to test'}
                                            </button>
                                        </div>
                                        {isHintOpen && (
                                            <div className="mt-2 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                                                <p className="text-xs text-indigo-800 leading-relaxed">{item.hint}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </CardContent>
            </Card>

            {/* Bottom Warning */}
            {!allPassed && (
                <div className="flex items-start gap-3 mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-amber-900">Ship route is locked.</p>
                        <p className="text-xs text-amber-700 mt-0.5">Complete all {TEST_ITEMS.length} tests to unlock the Ship page.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

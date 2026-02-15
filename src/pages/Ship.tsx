import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Rocket, Lock, CheckCircle2, ArrowRight, PartyPopper } from 'lucide-react';

const CHECKLIST_KEY = 'placement_readiness_test_checklist';
const TOTAL_TESTS = 10;

const TEST_IDS = [
    'jd_required', 'short_jd', 'skills_grouped', 'round_mapping',
    'score_deterministic', 'toggle_score', 'persist_refresh',
    'history_works', 'export_correct', 'no_console_errors'
];

export const Ship = () => {
    const navigate = useNavigate();
    const [passedCount, setPassedCount] = useState(0);
    const [isUnlocked, setIsUnlocked] = useState(false);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(CHECKLIST_KEY);
            if (stored) {
                const checks = JSON.parse(stored) as Record<string, boolean>;
                const count = TEST_IDS.filter(id => checks[id]).length;
                setPassedCount(count);
                setIsUnlocked(count === TOTAL_TESTS);
            }
        } catch { /* ignore */ }
    }, []);

    if (!isUnlocked) {
        return (
            <div className="max-w-2xl mx-auto pb-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Ship</h1>
                <p className="text-gray-500 mb-8">Final gate before shipping your product.</p>

                <Card className="border-red-200">
                    <CardContent className="py-16 flex flex-col items-center text-center">
                        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6">
                            <Lock className="w-10 h-10 text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-3">Ship Route Locked</h2>
                        <p className="text-gray-500 mb-2 max-w-md">
                            You must complete all <strong>{TOTAL_TESTS} tests</strong> in the Test Checklist before you can ship.
                        </p>
                        <p className="text-sm font-medium text-red-600 mb-8">
                            Currently passed: {passedCount} / {TOTAL_TESTS}
                        </p>

                        {/* Progress visualization */}
                        <div className="w-full max-w-xs mb-8">
                            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-red-400 transition-all duration-500"
                                    style={{ width: `${(passedCount / TOTAL_TESTS) * 100}%` }}
                                />
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/prp/07-test')}
                            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                        >
                            Go to Test Checklist <ArrowRight className="w-4 h-4" />
                        </button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto pb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Ship</h1>
            <p className="text-gray-500 mb-8">All tests passed. You're ready to ship.</p>

            <Card className="border-emerald-300 bg-emerald-50/20">
                <CardContent className="py-16 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6 animate-bounce">
                        <Rocket className="w-10 h-10 text-emerald-600" />
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                        <PartyPopper className="w-6 h-6 text-amber-500" />
                        <h2 className="text-2xl font-bold text-emerald-800">Ready to Ship!</h2>
                        <PartyPopper className="w-6 h-6 text-amber-500" />
                    </div>
                    <p className="text-gray-600 mb-2 max-w-md">
                        All {TOTAL_TESTS} quality checks have passed. Your Placement Readiness Platform is verified and production-ready.
                    </p>

                    <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-emerald-100 rounded-full">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="text-sm font-bold text-emerald-700">{TOTAL_TESTS} / {TOTAL_TESTS} Tests Passed</span>
                    </div>

                    <div className="mt-8 w-full max-w-md space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Input validation hardened</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Data schema standardized</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Edge cases handled</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700">All features tested and verified</span>
                        </div>
                    </div>

                    <p className="text-xs text-gray-400 mt-8 italic">"Confidence comes from proof."</p>
                </CardContent>
            </Card>
        </div>
    );
};

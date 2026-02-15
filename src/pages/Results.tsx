import { useParams, useNavigate } from 'react-router-dom';
import { getAnalysis, getHistory, updateAnalysis, flattenSkills, skillsToGroups } from '../lib/analyzer';
import type { AnalysisResult } from '../lib/analyzer';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { ArrowLeft, CheckCircle2, BookOpen, Calendar, HelpCircle, Target, Copy, Download, Check, Zap, Building2, Info, GitBranch } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';

export const Results = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [copiedField, setCopiedField] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            const found = getAnalysis(id);
            setResult(found);
        } else {
            const history = getHistory();
            if (history.length > 0) setResult(history[0]);
        }
    }, [id]);

    // Recalculate live score based on confidence toggles
    const calculateFinalScore = useCallback((r: AnalysisResult): number => {
        const base = r.baseScore ?? 35;
        const allSkills = flattenSkills(r.extractedSkills);
        let delta = 0;
        allSkills.forEach(skill => {
            const conf = r.skillConfidenceMap?.[skill];
            if (conf === 'know') delta += 2;
            else delta -= 2;
        });
        return Math.max(0, Math.min(100, base + delta));
    }, []);

    const toggleSkillConfidence = (skill: string) => {
        if (!result) return;
        const current = result.skillConfidenceMap?.[skill] || 'practice';
        const next = current === 'know' ? 'practice' : 'know';
        const updated: AnalysisResult = {
            ...result,
            skillConfidenceMap: { ...result.skillConfidenceMap, [skill]: next },
        };
        updated.finalScore = calculateFinalScore(updated);
        setResult(updated);
        updateAnalysis(updated);
    };

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const formatPlanText = (r: AnalysisResult): string => {
        return (r.plan7Days || []).map(d => `${d.day} — ${d.focus}\n${d.tasks.map(t => `  • ${t}`).join('\n')}`).join('\n\n');
    };

    const formatChecklistText = (r: AnalysisResult): string => {
        return (r.checklist || []).map(rd => `${rd.roundTitle}\n${rd.items.map(i => `  ☐ ${i}`).join('\n')}`).join('\n\n');
    };

    const formatQuestionsText = (r: AnalysisResult): string => {
        return (r.questions || []).map((q, i) => `${i + 1}. ${q}`).join('\n');
    };

    const downloadAsTxt = (r: AnalysisResult) => {
        const groups = skillsToGroups(r.extractedSkills);
        const allSkillsText = groups.map(g => `${g.label}: ${g.skills.join(', ')}`).join('\n');
        const content = [
            `PLACEMENT READINESS REPORT`,
            `========================`,
            `Company: ${r.company || 'N/A'}`,
            `Role: ${r.role || 'N/A'}`,
            `Date: ${new Date(r.createdAt).toLocaleDateString()}`,
            `Readiness Score: ${r.finalScore}/100 (base: ${r.baseScore})`,
            ``,
            `EXTRACTED SKILLS`,
            `----------------`,
            allSkillsText || 'No specific skills detected',
            ``,
            `ROUND-WISE CHECKLIST`,
            `--------------------`,
            formatChecklistText(r),
            ``,
            `7-DAY PREPARATION PLAN`,
            `----------------------`,
            formatPlanText(r),
            ``,
            `10 LIKELY INTERVIEW QUESTIONS`,
            `-----------------------------`,
            formatQuestionsText(r),
        ].join('\n');
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${r.company || 'analysis'}-${r.role || 'report'}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <HelpCircle className="w-16 h-16 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-700 mb-2">No Analysis Found</h2>
                <p className="text-gray-500 mb-6">Start by analyzing a Job Description to see results here.</p>
                <button onClick={() => navigate('/assessments')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                    Analyze a JD
                </button>
            </div>
        );
    }

    const liveScore = result.finalScore ?? result.baseScore ?? 0;
    const scoreColor = liveScore >= 75 ? 'text-emerald-600' : liveScore >= 50 ? 'text-amber-600' : 'text-red-600';
    const scoreRingColor = liveScore >= 75 ? 'stroke-emerald-500' : liveScore >= 50 ? 'stroke-amber-500' : 'stroke-red-500';

    const allSkillsList = flattenSkills(result.extractedSkills);
    const weakSkills = allSkillsList
        .filter(s => (result.skillConfidenceMap?.[s] || 'practice') === 'practice')
        .slice(0, 3);

    const skillGroups = skillsToGroups(result.extractedSkills);

    const CopyButton = ({ text, field, label }: { text: string; field: string; label: string }) => (
        <button
            onClick={() => copyToClipboard(text, field)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-indigo-200 hover:text-indigo-600 transition-all"
        >
            {copiedField === field ? <><Check className="w-3 h-3 text-emerald-500" /> Copied!</> : <><Copy className="w-3 h-3" /> {label}</>}
        </button>
    );

    return (
        <div className="max-w-5xl mx-auto pb-12">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back
            </button>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{result.company || 'Unknown Company'}</h1>
                    <p className="text-lg text-gray-500">{result.role || 'General Role'} &middot; {new Date(result.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="42" stroke="#E5E7EB" strokeWidth="8" fill="transparent" />
                            <circle cx="50" cy="50" r="42" className={scoreRingColor} strokeWidth="8" fill="transparent"
                                strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - liveScore / 100)} strokeLinecap="round"
                                style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
                        </svg>
                        <span className={`absolute inset-0 flex items-center justify-center text-xl font-bold transition-colors ${scoreColor}`}>{liveScore}</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-700">Readiness Score</p>
                        <p className="text-xs text-gray-400">out of 100 &middot; live</p>
                    </div>
                </div>
            </div>

            {/* Export Bar */}
            <div className="flex flex-wrap gap-2 mb-6">
                <CopyButton text={formatPlanText(result)} field="plan" label="Copy 7-day plan" />
                <CopyButton text={formatChecklistText(result)} field="checklist" label="Copy round checklist" />
                <CopyButton text={formatQuestionsText(result)} field="questions" label="Copy 10 questions" />
                <button
                    onClick={() => downloadAsTxt(result)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                >
                    <Download className="w-3 h-3" /> Download as TXT
                </button>
            </div>

            {/* Company Intel */}
            {result.companyIntel && (
                <Card className="mb-6 border-slate-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Building2 className="w-5 h-5 text-slate-600" /> Company Intel</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div className="bg-slate-50 rounded-lg p-4">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Industry</p>
                                <p className="text-sm font-medium text-slate-800">{result.companyIntel.industry}</p>
                            </div>
                            <div className="bg-slate-50 rounded-lg p-4">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Company Size</p>
                                <p className="text-sm font-medium text-slate-800">
                                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold mr-2 ${result.companyIntel.sizeCategory === 'Enterprise' ? 'bg-blue-100 text-blue-700' :
                                            result.companyIntel.sizeCategory === 'Mid-size' ? 'bg-purple-100 text-purple-700' :
                                                'bg-emerald-100 text-emerald-700'
                                        }`}>{result.companyIntel.sizeCategory}</span>
                                    {result.companyIntel.sizeCategory === 'Enterprise' ? '2000+ employees' :
                                        result.companyIntel.sizeCategory === 'Mid-size' ? '200–2000 employees' :
                                            '<200 employees'}
                                </p>
                            </div>
                            <div className="bg-slate-50 rounded-lg p-4">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Company</p>
                                <p className="text-sm font-medium text-slate-800">{result.companyIntel.name || 'Not specified'}</p>
                            </div>
                        </div>
                        <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
                            <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1.5">Typical Hiring Focus</p>
                            <p className="text-sm text-amber-900 leading-relaxed">{result.companyIntel.hiringFocus}</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Round Mapping Timeline */}
            {result.roundMapping && result.roundMapping.length > 0 && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><GitBranch className="w-5 h-5 text-violet-600" /> Interview Round Mapping</CardTitle>
                        <p className="text-xs text-gray-400 mt-1">Predicted round flow based on {result.companyIntel?.sizeCategory || 'company'} hiring pattern + detected skills.</p>
                    </CardHeader>
                    <CardContent>
                        <div className="relative">
                            {result.roundMapping.map((round, idx) => (
                                <div key={idx} className="relative pl-8 pb-8 last:pb-0">
                                    {idx < result.roundMapping.length - 1 && (
                                        <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-violet-300 to-violet-100"></div>
                                    )}
                                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-violet-100 border-2 border-violet-400 flex items-center justify-center">
                                        <span className="text-xs font-bold text-violet-700">{idx + 1}</span>
                                    </div>
                                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-violet-200 transition-colors">
                                        <h4 className="font-semibold text-gray-900 mb-1">{round.roundTitle}</h4>
                                        <p className="text-sm text-gray-600 mb-2">{round.focusAreas.join(', ')}</p>
                                        <div className="flex items-start gap-2 bg-violet-50 rounded-lg p-3">
                                            <Info className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                                            <p className="text-xs text-violet-800 leading-relaxed"><strong>Why this matters:</strong> {round.whyItMatters}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Skills with Toggles */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Target className="w-5 h-5 text-indigo-600" /> Extracted Skills</CardTitle>
                    <p className="text-xs text-gray-400 mt-1">Click a skill to toggle between "I know this" and "Need practice". Score updates live.</p>
                </CardHeader>
                <CardContent>
                    {skillGroups.map((group) => (
                        <div key={group.label} className="mb-5 last:mb-0">
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.label}</p>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => {
                                    const conf = result.skillConfidenceMap?.[skill] || 'practice';
                                    const isKnown = conf === 'know';
                                    return (
                                        <button
                                            key={skill}
                                            onClick={() => toggleSkillConfidence(skill)}
                                            className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 cursor-pointer ${isKnown
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                                    : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                                                }`}
                                        >
                                            {isKnown ? '✓' : '○'} {skill}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Checklist */}
                <Card>
                    <CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Round-wise Checklist</CardTitle></CardHeader>
                    <CardContent className="space-y-5">
                        {(result.checklist || []).map((round) => (
                            <div key={round.roundTitle}>
                                <h4 className="font-semibold text-gray-800 mb-2">{round.roundTitle}</h4>
                                <ul className="space-y-1.5">
                                    {round.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* 7-Day Plan */}
                <Card>
                    <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-blue-600" /> 7-Day Preparation Plan</CardTitle></CardHeader>
                    <CardContent className="space-y-5">
                        {(result.plan7Days || []).map((day) => (
                            <div key={day.day}>
                                <h4 className="font-semibold text-gray-800 mb-1">{day.day}</h4>
                                <p className="text-xs text-indigo-500 font-medium mb-2">Focus: {day.focus}</p>
                                <ul className="space-y-1.5">
                                    {day.tasks.map((task, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                                            {task}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Interview Questions */}
            <Card className="mt-6">
                <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5 text-purple-600" /> 10 Likely Interview Questions</CardTitle></CardHeader>
                <CardContent>
                    <ol className="space-y-3">
                        {(result.questions || []).map((q, i) => (
                            <li key={i} className="flex gap-3 text-sm text-gray-700">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center font-semibold text-xs">{i + 1}</span>
                                {q}
                            </li>
                        ))}
                    </ol>
                </CardContent>
            </Card>

            {/* Action Next Box */}
            {weakSkills.length > 0 && (
                <Card className="mt-6 border-indigo-200 bg-indigo-50/50">
                    <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                                <Zap className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-indigo-900 text-lg mb-2">Action Next</h3>
                                <p className="text-sm text-indigo-700 mb-3">Your top areas that need practice:</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {weakSkills.map(s => (
                                        <span key={s} className="px-3 py-1 bg-white text-amber-700 text-sm font-medium rounded-full border border-amber-200">{s}</span>
                                    ))}
                                </div>
                                <p className="text-sm font-medium text-indigo-800">→ Start Day 1 plan now.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Demo Mode Note */}
            <p className="text-center text-xs text-gray-400 mt-8 mb-2">Demo Mode: Company intel and round mapping generated heuristically. No external data used.</p>
        </div>
    );
};

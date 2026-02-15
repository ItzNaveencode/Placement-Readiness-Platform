import { useParams, useNavigate } from 'react-router-dom';
import { getAnalysis, getHistory } from '../lib/analyzer';
import type { AnalysisResult } from '../lib/analyzer';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { ArrowLeft, CheckCircle2, BookOpen, Calendar, HelpCircle, Target } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Results = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [result, setResult] = useState<AnalysisResult | null>(null);

    useEffect(() => {
        if (id) {
            const found = getAnalysis(id);
            setResult(found);
        } else {
            const history = getHistory();
            if (history.length > 0) setResult(history[0]);
        }
    }, [id]);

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

    const scoreColor = result.readinessScore >= 75 ? 'text-emerald-600' : result.readinessScore >= 50 ? 'text-amber-600' : 'text-red-600';
    const scoreRingColor = result.readinessScore >= 75 ? 'stroke-emerald-500' : result.readinessScore >= 50 ? 'stroke-amber-500' : 'stroke-red-500';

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
                                strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - result.readinessScore / 100)} strokeLinecap="round" />
                        </svg>
                        <span className={`absolute inset-0 flex items-center justify-center text-xl font-bold ${scoreColor}`}>{result.readinessScore}</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-700">Readiness Score</p>
                        <p className="text-xs text-gray-400">out of 100</p>
                    </div>
                </div>
            </div>

            {/* Skills */}
            <Card className="mb-6">
                <CardHeader><CardTitle className="flex items-center gap-2"><Target className="w-5 h-5 text-indigo-600" /> Extracted Skills</CardTitle></CardHeader>
                <CardContent>
                    {result.extractedSkills.map((group) => (
                        <div key={group.category} className="mb-4 last:mb-0">
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.category}</p>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-full border border-indigo-100">{skill}</span>
                                ))}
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
                        {result.checklist.map((round) => (
                            <div key={round.round}>
                                <h4 className="font-semibold text-gray-800 mb-2">{round.round}</h4>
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
                        {result.plan.map((day) => (
                            <div key={day.day}>
                                <h4 className="font-semibold text-gray-800 mb-2">{day.day}</h4>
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
                        {result.questions.map((q, i) => (
                            <li key={i} className="flex gap-3 text-sm text-gray-700">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center font-semibold text-xs">{i + 1}</span>
                                {q}
                            </li>
                        ))}
                    </ol>
                </CardContent>
            </Card>
        </div>
    );
};

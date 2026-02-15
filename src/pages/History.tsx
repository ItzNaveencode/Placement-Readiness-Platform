import { useNavigate } from 'react-router-dom';
import { getHistory } from '../lib/analyzer';
import type { AnalysisResult } from '../lib/analyzer';
import { Card, CardContent } from '../components/ui/card';
import { Clock, Trash2, FileText } from 'lucide-react';

export const History = () => {
    const navigate = useNavigate();
    const history = getHistory();

    const handleDelete = (id: string) => {
        const updated = history.filter((item) => item.id !== id);
        localStorage.setItem('placement_readiness_history', JSON.stringify(updated));
        window.location.reload(); // simple refresh
    };

    const scoreColor = (score: number) => score >= 75 ? 'text-emerald-600 bg-emerald-50' : score >= 50 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50';

    return (
        <div className="max-w-3xl mx-auto pb-12">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Analysis History</h1>
                    <p className="text-gray-500">Your past JD analyses, persisted locally.</p>
                </div>
                <button onClick={() => navigate('/assessments')} className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors">
                    + New Analysis
                </button>
            </div>

            {history.length === 0 ? (
                <Card>
                    <CardContent className="py-16 flex flex-col items-center text-center">
                        <FileText className="w-16 h-16 text-gray-200 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Analyses Yet</h3>
                        <p className="text-gray-400 mb-6">Analyze a Job Description to start building your history.</p>
                        <button onClick={() => navigate('/assessments')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                            Analyze Your First JD
                        </button>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {history.map((item: AnalysisResult) => (
                        <Card key={item.id} className="hover:border-indigo-200 transition-colors cursor-pointer group">
                            <CardContent className="p-5 flex items-center justify-between gap-4">
                                <div className="flex-1 min-w-0" onClick={() => navigate(`/results/${item.id}`)}>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="font-semibold text-gray-900 truncate">{item.company || 'Unknown Company'}</h3>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${scoreColor(item.readinessScore)}`}>
                                            {item.readinessScore}%
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">{item.role || 'General Role'}</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                                        <Clock className="w-3 h-3" />
                                        {new Date(item.createdAt).toLocaleString()}
                                    </div>
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                                    className="p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeJD, saveAnalysis } from '../lib/analyzer';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';

export const Analyzer = () => {
    const navigate = useNavigate();
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [jd, setJd] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = () => {
        setLoading(true);
        setTimeout(() => {
            const result = analyzeJD(company, role, jd);
            saveAnalysis(result);
            navigate(`/results/${result.id}`);
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="max-w-2xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">New JD Analysis</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Job Description Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            value={company}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompany(e.target.value)}
                            placeholder="e.g. Google, Startup Inc."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role Title</label>
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            value={role}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRole(e.target.value)}
                            placeholder="e.g. Frontend Engineer, SDE-1"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Paste Job Description</label>
                        <textarea
                            className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-sans text-sm"
                            placeholder="Paste the full JD text here..."
                            value={jd}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setJd(e.target.value)}
                        />
                        <p className="text-xs text-gray-500 mt-2 text-right">{jd.length} characters</p>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={!jd.trim() || loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                                Analyzing...
                            </span>
                        ) : 'Generate Preparation Plan'}
                    </button>
                </CardContent>
            </Card>
        </div>
    );
};

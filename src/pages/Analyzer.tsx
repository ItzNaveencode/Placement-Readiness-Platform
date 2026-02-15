import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeJD, saveAnalysis } from '../lib/analyzer';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { AlertTriangle } from 'lucide-react';

export const Analyzer = () => {
    const navigate = useNavigate();
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [jd, setJd] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const jdTooShort = jd.trim().length > 0 && jd.trim().length < 200;

    const handleAnalyze = () => {
        setError('');

        if (!jd.trim()) {
            setError('Job Description is required. Please paste the full JD text.');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            const result = analyzeJD(company.trim(), role.trim(), jd.trim());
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
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Company Name <span className="text-gray-400 text-xs font-normal">(optional)</span>
                        </label>
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            value={company}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompany(e.target.value)}
                            placeholder="e.g. Google, Infosys, Startup Inc."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Role Title <span className="text-gray-400 text-xs font-normal">(optional)</span>
                        </label>
                        <input
                            type="text"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            value={role}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRole(e.target.value)}
                            placeholder="e.g. Frontend Engineer, SDE-1"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Paste Job Description <span className="text-red-400">*</span>
                        </label>
                        <textarea
                            className={`w-full h-40 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-sans text-sm ${error ? 'border-red-300 bg-red-50/30' : 'border-gray-300'
                                }`}
                            placeholder="Paste the full JD text here..."
                            value={jd}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => { setJd(e.target.value); setError(''); }}
                        />
                        <div className="flex items-center justify-between mt-2">
                            <div>
                                {error && (
                                    <p className="text-sm text-red-600 font-medium">{error}</p>
                                )}
                            </div>
                            <p className={`text-xs text-right ${jdTooShort ? 'text-amber-600' : 'text-gray-500'}`}>{jd.length} characters</p>
                        </div>

                        {jdTooShort && (
                            <div className="flex items-start gap-2 mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                <p className="text-xs text-amber-800">
                                    This JD is too short to analyze deeply. Paste the full JD for better output. Analysis will still proceed but with reduced confidence.
                                </p>
                            </div>
                        )}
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

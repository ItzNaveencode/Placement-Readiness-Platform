import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Video, BarChart2, ArrowRight } from 'lucide-react';

export const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Navigation */}
            <header className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">P</span>
                    </div>
                    <span className="font-bold text-xl text-gray-900">PlacementPrep</span>
                </div>
                <div className="flex items-center gap-4">
                    <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium text-sm transition-colors">Resources</a>
                    <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium text-sm transition-colors">Sign In</a>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors"
                    >
                        Get Started
                    </button>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="px-6 py-20 md:py-32 max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-8">
                        <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
                        New Batches Starting Soon
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                        Ace Your <span className="text-indigo-600">Placement</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Practice, assess, and prepare for your dream job with our comprehensive platform designed for student success.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2 group"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all hover:border-gray-300">
                            Learn More
                        </button>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="px-6 py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need to Succeed</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">Master technical skills, simulate real interviews, and track your growth.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <FeatureCard
                                icon={<CheckCircle2 className="w-8 h-8 text-white" />}
                                title="Practice Problems"
                                description="Solve thousands of curated coding challenges across all difficulty levels."
                                color="bg-blue-500"
                            />
                            <FeatureCard
                                icon={<Video className="w-8 h-8 text-white" />}
                                title="Mock Interviews"
                                description="Real-time peer mock interviews with detailed feedback and analysis."
                                color="bg-purple-500"
                            />
                            <FeatureCard
                                icon={<BarChart2 className="w-8 h-8 text-white" />}
                                title="Track Progress"
                                description="Visualize your performance metrics and identify areas for improvement."
                                color="bg-emerald-500"
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
                            <span className="text-white font-bold text-xs">P</span>
                        </div>
                        <span className="font-bold text-gray-900">PlacementPrep</span>
                    </div>
                    <div className="text-gray-500 text-sm">
                        © 2026 PlacementPrep by KodNest. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">LinkedIn</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">GitHub</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
}

const FeatureCard = ({ icon, title, description, color }: FeatureCardProps) => (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
        <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-opacity-20`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);

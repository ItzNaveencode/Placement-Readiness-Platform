import {
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar
} from 'recharts';
import {
    PlayCircle,
    Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

const skillData = [
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
];

export const Dashboard = () => {
    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500">Track your preparation progress and upcoming tasks.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column - 8 cols */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* Top Row: Readiness & Skills */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Overall Readiness */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Overall Readiness</CardTitle>
                                <CardDescription>Your aggregate score across all domains</CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-col items-center justify-center py-6">
                                <div className="relative w-48 h-48 flex items-center justify-center">
                                    {/* Circular Progress SVG */}
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle
                                            cx="96"
                                            cy="96"
                                            r="88"
                                            stroke="#F3F4F6"
                                            strokeWidth="12"
                                            fill="transparent"
                                        />
                                        <circle
                                            cx="96"
                                            cy="96"
                                            r="88"
                                            stroke="currentColor"
                                            strokeWidth="12"
                                            fill="transparent"
                                            strokeDasharray={2 * Math.PI * 88}
                                            strokeDashoffset={2 * Math.PI * 88 * (1 - 0.72)}
                                            className="text-indigo-600 transition-all duration-1000 ease-out"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <span className="text-5xl font-bold text-indigo-900">72</span>
                                        <span className="text-sm font-medium text-gray-500 mt-1">/ 100</span>
                                    </div>
                                </div>
                                <div className="mt-4 text-center">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                                        On Track
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Skill Breakdown */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Skill Breakdown</CardTitle>
                                <CardDescription>Performance by category</CardDescription>
                            </CardHeader>
                            <CardContent className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                        <PolarGrid stroke="#E5E7EB" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12 }} />
                                        <Radar
                                            name="Skills"
                                            dataKey="A"
                                            stroke="#4F46E5"
                                            fill="#4F46E5"
                                            fillOpacity={0.2}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Continue Practice */}
                    <Card>
                        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <PlayCircle className="w-8 h-8 text-indigo-600" />
                            </div>
                            <div className="flex-1 w-full text-center md:text-left">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-semibold text-lg text-gray-900">Dynamic Programming</h3>
                                    <span className="text-sm font-medium text-indigo-600">3/10 Completed</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5 mb-1">
                                    <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                                </div>
                                <p className="text-sm text-gray-500">Last practiced 2 hours ago</p>
                            </div>
                            <button className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors w-full md:w-auto">
                                Continue
                            </button>
                        </CardContent>
                    </Card>

                </div>

                {/* Right Column - 4 cols */}
                <div className="lg:col-span-4 flex flex-col gap-6">

                    {/* Weekly Goals */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Weekly Goals</CardTitle>
                            <CardDescription>Your activity this week</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                                <div className="flex justify-between text-sm font-medium mb-1">
                                    <span className="text-gray-700">Problems Solved</span>
                                    <span className="text-indigo-600">12/20</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                            </div>

                            <div className="flex justify-between pt-2">
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${[0, 1, 3, 4].includes(i)
                                            ? 'bg-indigo-600 text-white'
                                            : 'bg-gray-100 text-gray-400'
                                            }`}>
                                            {day}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Assessments */}
                    <Card className="flex-1">
                        <CardHeader>
                            <CardTitle>Upcoming Assessments</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {/* Item 1 */}
                                <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="bg-white p-2 rounded-md shadow-sm border border-gray-100 text-center min-w-[50px]">
                                        <span className="block text-xs text-gray-500 font-medium">FEB</span>
                                        <span className="block text-lg font-bold text-gray-900">16</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">DSA Mock Test</h4>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <Clock className="w-3 h-3" />
                                            10:00 AM
                                        </div>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="bg-white p-2 rounded-md shadow-sm border border-gray-100 text-center min-w-[50px]">
                                        <span className="block text-xs text-gray-500 font-medium">FEB</span>
                                        <span className="block text-lg font-bold text-gray-900">18</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">System Design Review</h4>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <Clock className="w-3 h-3" />
                                            2:00 PM
                                        </div>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="bg-white p-2 rounded-md shadow-sm border border-gray-100 text-center min-w-[50px]">
                                        <span className="block text-xs text-gray-500 font-medium">FEB</span>
                                        <span className="block text-lg font-bold text-gray-900">20</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-sm">HR Interview Prep</h4>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <Clock className="w-3 h-3" />
                                            11:00 AM
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
};

// ReactNode removed

export const PlaceholderPage = ({ title }: { title: string }) => (
    <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>
        <div className="bg-white p-12 rounded-xl shadow-sm border border-dashed border-gray-300 flex items-center justify-center">
            <p className="text-gray-500 text-lg">Coming Soon</p>
        </div>
    </div>
);

export default function ColumnSkeleton() {
    return (
        <div className="bg-gray-100 rounded-lg p-4 w-80 flex-shrink-0 animate-pulse">
            <div className="h-6 bg-gray-300 rounded w-32 mb-4"></div>
            <div className="space-y-2">
                <div className="h-24 bg-gray-300 rounded"></div>
                <div className="h-24 bg-gray-300 rounded"></div>
                <div className="h-24 bg-gray-300 rounded"></div>
            </div>
        </div>
    );
}
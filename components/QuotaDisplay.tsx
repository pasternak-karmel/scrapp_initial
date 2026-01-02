export function QuotaDisplay({ remaining, limit }: { remaining: number; limit: number }) {
    const percentage = (remaining / limit) * 100;
    const color = percentage > 50 ? 'green' : percentage > 20 ? 'yellow' : 'red';

    return (
        <div className="flex items-center gap-3">
            <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                    className={`h-full transition-all duration-300 ${color === 'green' ? 'bg-green-500' :
                            color === 'yellow' ? 'bg-yellow-500' :
                                'bg-red-500'
                        }`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {remaining}/{limit}
            </span>
        </div>
    );
}

export default function ProductSkeleton() {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
            {/* Image Placeholder */}
            <div className="bg-gray-200 h-48 w-full" />

            {/* Content Placeholder */}
            <div className="p-4 space-y-3">
                {/* Title */}
                <div className="h-4 bg-gray-200 rounded w-3/4" />

                {/* Description */}
                <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>

                {/* Rating */}
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-4 h-4 bg-gray-200 rounded-full" />
                    ))}
                </div>

                {/* Price & Button */}
                <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-gray-200 rounded w-16" />
                    <div className="h-8 bg-gray-200 rounded-full w-8" />
                </div>
            </div>
        </div>
    );
}

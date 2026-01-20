export default function Shimmer(){
  return (
    <div className="max-w-[60%] pt-2 mt-20 mx-auto animate-pulse">
        {/* Breadcrumb */}
        <div className="h-4 w-32 bg-gray-200 rounded mb-4"></div>

        {/* Title */}
        <div className="h-8 w-48 bg-gray-300 rounded mb-6"></div>

        {/* Box with rating, price, type, outlet info */}
        <div className="bg-gray-100 border border-gray-200 rounded-xl p-6 mb-10 space-y-3">
        <div className="h-5 w-64 bg-gray-200 rounded"></div>
        <div className="h-4 w-48 bg-gray-200 rounded"></div>
        <div className="h-4 w-36 bg-gray-200 rounded"></div>
        <div className="h-4 w-32 bg-gray-200 rounded"></div>
        </div>

        {/* Deals For You Heading */}
        <div className="h-5 w-36 bg-gray-300 rounded mb-6"></div>

        {/* Deals Cards */}
        <div className="flex gap-6">
        <div className="h-28 w-60 bg-gray-200 rounded-lg"></div>
        <div className="h-28 w-60 bg-gray-200 rounded-lg"></div>
        <div className="h-28 w-60 bg-gray-200 rounded-lg"></div>
        </div>
    </div>
  );
};
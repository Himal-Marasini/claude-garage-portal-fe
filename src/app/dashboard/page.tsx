export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-600 font-normal mt-2">
            Welcome to your bike maintenance service portal
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6">
            <svg
              className="w-12 h-12 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Dashboard Coming Soon
          </h2>
          <p className="text-gray-600 font-normal max-w-md">
            Your comprehensive bike maintenance dashboard is being prepared. 
            Use the sidebar navigation to explore different management sections.
          </p>
        </div>
      </div>
    </div>
  );
}
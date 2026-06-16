import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center px-4">
            <h1 className="text-8xl font-extrabold text-blue-500 mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                Page Not Found
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm">
                The page you're looking for doesn't exist or has been moved.
            </p>
            <button
                onClick={() => navigate("/dashboard")}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
                Back to Dashboard
            </button>
        </div>
    );
};

export default NotFoundPage;

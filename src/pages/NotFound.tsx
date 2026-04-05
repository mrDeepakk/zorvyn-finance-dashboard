import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">

      <div className="text-center max-w-md">

        {/* 404 */}
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-violet-500 to-purple-400 bg-clip-text text-transparent">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-2 text-gray-400 text-sm">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Illustration (optional emoji) */}
        <div className="mt-6 text-5xl animate-bounce">
          🚀
        </div>

        {/* Button */}
        <button
          onClick={() => navigate("/")}
          className="
            mt-6 px-5 py-2.5 rounded-full 
            bg-gradient-to-r from-violet-600 to-purple-500 
            text-white text-sm font-medium
            shadow-[0_0_20px_rgba(139,92,246,0.5)]
            hover:scale-105 transition-all duration-200
          "
        >
          ← Back to Dashboard
        </button>

      </div>
    </div>
  );
};

export default NotFound;
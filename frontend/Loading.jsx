import React from "react";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="flex flex-col items-center gap-4">
        
        <div className="relative">
          <div className="w-16 h-16 border-4 border-white/20 rounded-full"></div>

          <div className="absolute inset-0 w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        <h2 className="text-white text-lg font-medium animate-pulse">
          Loading...
        </h2>

      </div>
    </div>
  );
};

export default Loading;
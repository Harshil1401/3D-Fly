import React from 'react';

const CardLoading = () => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 animate-pulse">
      <div className="bg-slate-700 rounded-lg w-16 h-16 mb-4" />
      <div className="space-y-3">
        <div className="h-4 bg-slate-700 rounded w-3/4" />
        <div className="h-3 bg-slate-700 rounded w-full" />
        <div className="h-3 bg-slate-700 rounded w-5/6" />
      </div>
    </div>
  );
};

export default CardLoading;
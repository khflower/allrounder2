
import React from 'react';

interface DashboardProps {
  currentTotal: number;
  targetTotal: number;
  totalRequiredCost: number;
}

const Dashboard: React.FC<DashboardProps> = ({ currentTotal, targetTotal, totalRequiredCost }) => {
  const percentage = Math.min(100, (currentTotal / targetTotal) * 100);
  const remaining = Math.max(0, targetTotal - currentTotal);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg flex flex-col items-center justify-center">
        <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">현재 합산 레벨</span>
        <div className="text-4xl font-black text-blue-400 mt-1">
          {currentTotal.toLocaleString()}
        </div>
        <div className="text-slate-500 text-xs">/ {targetTotal.toLocaleString()}</div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg flex flex-col justify-center">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">진행도</span>
          <span className="text-emerald-400 font-bold text-sm">{percentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-700 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg flex flex-col items-center justify-center">
        <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">남은 레벨</span>
        <div className={`text-3xl font-black mt-1 ${remaining === 0 ? 'text-emerald-400' : 'text-orange-400'}`}>
          {remaining === 0 ? '달성 완료!' : remaining.toLocaleString()}
        </div>
      </div>

      <div className="bg-slate-900 border border-emerald-900/30 p-5 rounded-2xl shadow-lg flex flex-col items-center justify-center bg-emerald-900/5">
        <span className="text-emerald-500 text-[10px] font-semibold uppercase tracking-wider">필요 정령의 흔적</span>
        <div className="text-3xl font-black text-emerald-400 mt-1">
          {totalRequiredCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </div>
        <div className="text-emerald-600 text-[10px] mt-1">1205 달성까지 (계정 합산)</div>
      </div>
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';

const CalendarCard: React.FC = () => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="dashboard-card h-full flex">
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors"><ChevronLeft size={20} className="text-gray-400" /></button>
          <span className="text-xl font-black text-gray-800 tracking-tight">June 2026</span>
          <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors"><ChevronRight size={20} className="text-gray-400" /></button>
        </div>

        <div className="grid grid-cols-7 gap-y-4 text-center">
          {weekDays.map(d => (
            <span key={d} className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{d}</span>
          ))}
          {/* Empty slots for alignment */}
          <span className="p-2"></span>
          {days.map(d => (
            <div key={d} className="relative p-1 flex items-center justify-center">
              <span className={`text-sm font-bold w-10 h-10 flex items-center justify-center transition-all cursor-pointer ${
                d === 9 
                  ? 'text-white bg-[#4F46E5] rounded-2xl shadow-lg shadow-indigo-100' 
                  : d === 26 
                    ? 'bg-rose-100 text-rose-600 rounded-2xl' 
                    : 'text-gray-600 hover:bg-gray-50 rounded-2xl'
              }`}>
                {d}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-36 bg-[#F8F9FF] p-8 border-l border-gray-50 flex flex-col justify-center gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Holiday</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Weekoff</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Leave</span>
              <Info size={10} className="text-gray-300" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">On Duty</span>
              <Info size={10} className="text-gray-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarCard;

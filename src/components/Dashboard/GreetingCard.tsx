import React, { useState, useEffect } from 'react';

const GreetingCard: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: true 
    });
  };

  return (
    <div className="relative h-full rounded-[32px] overflow-hidden bg-gradient-to-br from-[#00D2FF] to-[#3A7BD5] p-10 text-white flex flex-col justify-between shadow-xl shadow-blue-100">
      {/* Decorative Elements */}
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute top-20 left-20 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-400/20 rounded-full blur-xl"></div>

      <div className="z-10">
        <div className="text-2xl font-bold tracking-tight mb-2 opacity-90">
          {formatTime(time)}
        </div>
        <div className="text-4xl font-extrabold tracking-tight">
          Good Afternoon, <br/>
          <span className="text-blue-100">Murali</span>
        </div>
      </div>

      <div className="z-10 flex items-end justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-bold uppercase tracking-widest opacity-70">Current Temp</span>
          <div className="text-8xl font-black tracking-tighter leading-none">
            39°
          </div>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider">
          Dubai, UAE
        </div>
      </div>
    </div>
  );
};

export default GreetingCard;

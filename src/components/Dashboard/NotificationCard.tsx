import React from 'react';
import { Bell, Mail, CheckCircle2 } from 'lucide-react';

const NotificationCard: React.FC = () => {
  const notifications = [
    { id: 1, text: "Your simple permission request has been approved.", active: true },
    { id: 2, text: "Your leave application request has been approved.", active: true },
    { id: 3, text: "Your leave application request has been approved.", active: true },
    { id: 4, text: "Your leave application request has been approved.", active: true },
    { id: 5, text: "Your leave application request has been approved.", active: false },
    { id: 6, text: "Your leave application request has been approved.", active: false },
  ];

  return (
    <div className="dashboard-card h-full p-6">
      <div className="flex items-center gap-2 mb-6">
        <Bell size={18} className="text-gray-400" />
        <h3 className="font-bold text-gray-800">Notification</h3>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${n.active ? 'bg-[#4F46E5] text-white' : 'bg-gray-100 text-gray-400'}`}>
                <Mail size={16} />
              </div>
              <span className={`text-sm ${n.active ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
                {n.text}
              </span>
            </div>
            <div className={`p-1 rounded-full border ${n.active ? 'border-blue-100 text-blue-500' : 'border-gray-100 text-gray-300'}`}>
              <CheckCircle2 size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationCard;

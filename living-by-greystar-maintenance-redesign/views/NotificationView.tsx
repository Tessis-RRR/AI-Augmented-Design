
import React from 'react';

interface NotificationViewProps {
  onBack: () => void;
}

const NotificationView: React.FC<NotificationViewProps> = ({ onBack }) => {
  const notifications = [
    { 
      id: 1, 
      type: 'maintenance', 
      title: 'Technician is On-Site', 
      message: 'Marcus is at your unit for: Smoke Detector.', 
      time: '12m ago', 
      isNew: true 
    },
    { 
      id: 2, 
      type: 'community', 
      title: 'Package Delivered', 
      message: 'A package for Shiyu was delivered to the lockers.', 
      time: '2h ago', 
      isNew: false 
    },
    { 
      id: 3, 
      type: 'maintenance', 
      title: 'Repair Scheduled', 
      message: 'Your refrigerator repair is scheduled for tomorrow at 2:00 PM.', 
      time: '1d ago', 
      isNew: false 
    },
  ];

  return (
    <div className="min-h-full bg-slate-50">
      <header className="px-6 pt-10 pb-6 bg-white shadow-sm flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h1 className="text-xl font-bold text-slate-900 ml-2">Notifications</h1>
        </div>
        <button className="text-blue-600 text-sm font-semibold">Mark all as read</button>
      </header>

      <div className="p-4 space-y-3">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`p-4 rounded-2xl flex items-start space-x-4 border transition-all ${
              notif.isNew ? 'bg-white border-blue-100 shadow-md shadow-blue-50/50 ring-1 ring-blue-50' : 'bg-white border-slate-100'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              notif.type === 'maintenance' ? 'bg-orange-50 text-orange-500' : 'bg-indigo-50 text-indigo-500'
            }`}>
              {notif.type === 'maintenance' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              )}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-slate-900 text-sm">{notif.title}</h4>
                <span className="text-[10px] font-medium text-slate-400">{notif.time}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
            </div>
            {notif.isNew && <div className="w-2 h-2 rounded-full bg-blue-600 self-center" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationView;

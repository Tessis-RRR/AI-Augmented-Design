
import React, { useState } from 'react';
import { MaintenanceRequest, RequestStatus } from '../types';

interface RequestListViewProps {
  requests: MaintenanceRequest[];
  onSelect: (id: string) => void;
  onCreate: () => void;
  onBack: () => void;
}

const RequestListView: React.FC<RequestListViewProps> = ({ requests, onSelect, onCreate, onBack }) => {
  const [filter, setFilter] = useState<'ACTIVE' | 'CLOSED'>('ACTIVE');
  
  const filteredRequests = requests.filter(r => {
    const isHistory = r.status === RequestStatus.COMPLETED || r.status === RequestStatus.CANCELLED;
    return filter === 'ACTIVE' ? !isHistory : isHistory;
  });

  const getStatusBadge = (status: RequestStatus) => {
    switch(status) {
      case RequestStatus.RECEIVED: return 'bg-slate-100 text-slate-500';
      case RequestStatus.REVIEWED: return 'bg-blue-50 text-blue-700';
      case RequestStatus.ASSIGNED: return 'bg-blue-100 text-blue-800';
      case RequestStatus.IN_PROGRESS: return 'bg-indigo-50 text-indigo-700';
      case RequestStatus.COMPLETED: return 'bg-green-50 text-green-700';
      case RequestStatus.CANCELLED: return 'bg-red-50 text-red-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getActiveSegment = (status: RequestStatus) => {
    if (status === RequestStatus.COMPLETED || status === RequestStatus.CANCELLED) return 2;
    if (status === RequestStatus.ASSIGNED || status === RequestStatus.SCHEDULED || status === RequestStatus.IN_PROGRESS) return 1;
    return 0;
  };

  const segments = ['RECEIVED', 'IN PROGRESS', 'CLOSED'];

  const activeCount = requests.filter(r => r.status !== RequestStatus.COMPLETED && r.status !== RequestStatus.CANCELLED).length;
  const historyCount = requests.filter(r => r.status === RequestStatus.COMPLETED || r.status === RequestStatus.CANCELLED).length;

  return (
    <div className="min-h-full flex flex-col bg-slate-50/50">
      <header className="px-6 pt-10 pb-4 bg-white sticky top-0 z-20 shadow-sm border-b border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h1 className="text-xl font-bold text-slate-900">Service Requests</h1>
          <div className="w-10"></div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setFilter('ACTIVE')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${filter === 'ACTIVE' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            Active ({activeCount})
          </button>
          <button 
            onClick={() => setFilter('CLOSED')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${filter === 'CLOSED' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            History ({historyCount})
          </button>
        </div>
      </header>

      <div className="p-4 space-y-4 flex-1 pb-32">
        {filteredRequests.map(req => {
          const activeSegment = getActiveSegment(req.status);
          return (
            <button 
              key={req.id} 
              onClick={() => onSelect(req.id)}
              className="w-full bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 text-left hover:border-blue-200 transition-colors relative"
            >
              <div className="flex justify-between items-start mb-3">
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg ${getStatusBadge(req.status)}`}>
                  {req.status}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {new Date(req.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h4 className="font-bold text-slate-900 text-xl mb-1">{req.subCategory}</h4>
              <p className="text-slate-500 text-sm mb-5 line-clamp-1">{req.description}</p>
              
              {/* Feature: The Procedure Line in the list card */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-1.5 px-0.5">
                  {segments.map((seg, i) => (
                    <span key={seg} className={`text-[8px] font-bold tracking-widest uppercase ${i <= activeSegment ? 'text-slate-900' : 'text-slate-300'}`}>
                      {seg}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-1 h-1.5">
                  {segments.map((_, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 rounded-full transition-all duration-700 ${
                        i <= activeSegment ? 'bg-[#0a1f3d]' : 'bg-slate-100'
                      }`} 
                    />
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs text-slate-400 italic">
                  {req.status === RequestStatus.REVIEWED ? 'Assigning technician...' : 
                   req.status === RequestStatus.COMPLETED ? 'Job was completed' : 
                   req.status === RequestStatus.CANCELLED ? 'Request was cancelled' :
                   req.assignedStaff ? `Working with ${req.assignedStaff.name}` : 'Receiving request details...'}
                </span>
                <div className="text-blue-600 text-sm font-bold flex items-center">
                  View Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </button>
          );
        })}
        
        {filteredRequests.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            </div>
            <p className="text-slate-400 font-medium">No {filter.toLowerCase()} requests found.</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6">
        <button 
          onClick={onCreate}
          className="w-full bg-[#0a1f3d] text-white py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          <span>New Service Request</span>
        </button>
      </div>
    </div>
  );
};

export default RequestListView;

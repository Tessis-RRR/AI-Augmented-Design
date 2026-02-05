
import React, { useState, useEffect } from 'react';
import { MaintenanceRequest, RequestStatus } from '../types';

interface RequestDetailViewProps {
  request: MaintenanceRequest;
  onBack: () => void;
  onAddUpdate: (message: string, author?: 'RESIDENT' | 'STAFF') => void;
  onReschedule: (newTime: string) => void;
}

const RESCHEDULE_DAYS = [
  { label: 'WED', date: 'Feb 7', available: true },
  { label: 'THU', date: 'Feb 8', available: true },
  { label: 'FRI', date: 'Feb 9', available: true },
  { label: 'MON', date: 'Feb 12', available: false }, // Set one to false to test error
];

const TIME_SLOTS = [
  { id: 'morning', label: 'Morning (8AM - 12PM)', available: true },
  { id: 'afternoon', label: 'Afternoon (12PM - 4PM)', available: true },
  { id: 'evening', label: 'Evening (4PM - 6PM)', available: false }, // Set one to false to test error
];

const RequestDetailView: React.FC<RequestDetailViewProps> = ({ request, onBack, onAddUpdate, onReschedule }) => {
  const [updateText, setUpdateText] = useState('');
  const [showFullSubmission, setShowFullSubmission] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isUpdatingTime, setIsUpdatingTime] = useState(false);
  const [showAddUpdateModal, setShowAddUpdateModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [notificationY, setNotificationY] = useState<number>(0);
  
  // State for single-select (Reschedule) or multi-select (Availability)
  const [selectedDays, setSelectedDays] = useState<number[]>([]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const isInitial = request.status === RequestStatus.RECEIVED || request.status === RequestStatus.REVIEWED;
  const isInProgress = request.status === RequestStatus.IN_PROGRESS || request.status === RequestStatus.SCHEDULED;

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const toggleDay = (e: React.MouseEvent, index: number, available: boolean) => {
    if (isInProgress && !available) {
      // Calculate Y relative to the container
      const container = e.currentTarget.closest('.min-h-full');
      if (container) {
        const rect = container.getBoundingClientRect();
        setNotificationY(e.clientY - rect.top);
      }
      setNotification("This date is currently not available for rescheduling.");
      return;
    }

    if (isInitial) {
      setSelectedDays(prev => 
        prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
      );
    } else {
      setSelectedDays([index]);
    }
  };

  const toggleSlot = (e: React.MouseEvent, id: string, available: boolean) => {
    if (isInProgress && !available) {
      // Calculate Y relative to the container
      const container = e.currentTarget.closest('.min-h-full');
      if (container) {
        const rect = container.getBoundingClientRect();
        setNotificationY(e.clientY - rect.top);
      }
      setNotification("This time slot is not available. Please pick another.");
      return;
    }

    if (isInitial) {
      setSelectedSlots(prev => 
        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      );
    } else {
      setSelectedSlots([id]);
    }
  };

  const handleSend = () => {
    if (updateText.trim()) {
      onAddUpdate(updateText, 'RESIDENT');
      setUpdateText('');
      setShowAddUpdateModal(false);
    }
  };

  const handleConfirmCancel = () => {
    onAddUpdate("Resident requested cancellation.", 'RESIDENT');
    setShowCancelModal(false);
    onBack();
  };

  const handleConfirmTimeSelection = () => {
    if (selectedSlots.length > 0 && selectedDays.length > 0) {
      if (isInitial) {
        const dayLabels = selectedDays.map(d => RESCHEDULE_DAYS[d].date).join(', ');
        const slotLabels = selectedSlots.map(s => TIME_SLOTS.find(ts => ts.id === s)?.label.split(' ')[0]).join(', ');
        const message = `Resident shared availability: ${dayLabels} (${slotLabels}).`;
        onAddUpdate(message, 'RESIDENT');
      } else {
        const day = RESCHEDULE_DAYS[selectedDays[0]];
        const slotLabel = TIME_SLOTS.find(s => s.id === selectedSlots[0])?.label;
        const newTimeLabel = `${day.label}, ${day.date} • ${slotLabel}`;
        onReschedule(newTimeLabel);
        onAddUpdate(`Resident requested a new maintenance appointment for ${newTimeLabel}.`, 'RESIDENT');
      }
      setIsUpdatingTime(false);
      setSelectedDays([]);
      setSelectedSlots([]);
    }
  };

  const sortedUpdates = [...request.updates].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const isHistorical = request.status === RequestStatus.COMPLETED || request.status === RequestStatus.CANCELLED;

  const getAppointmentParts = (windowStr?: string) => {
    if (!windowStr) return null;
    try {
      const [datePart, timePart] = windowStr.split(' • ');
      const [day, date] = datePart.split(', ');
      return { day, date, time: timePart };
    } catch (e) {
      return { day: windowStr, date: '', time: '' };
    }
  };

  const appointment = getAppointmentParts(request.scheduledWindow);

  return (
    <div className="min-h-full flex flex-col bg-slate-50 relative overflow-x-hidden">
      {/* Floating Notification - Positioned at click Y */}
      {notification && (
        <div 
          className="absolute left-1/2 -translate-x-1/2 z-[100] w-[90%] animate-in fade-in zoom-in-95 duration-300 pointer-events-none"
          style={{ top: `${notificationY - 40}px` }} // Offset slightly to not cover finger
        >
          <div className="bg-red-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-white/10 backdrop-blur-sm">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs font-bold leading-tight">{notification}</p>
          </div>
        </div>
      )}

      {/* Redesigned Header */}
      <header className="px-6 pt-12 pb-5 bg-white sticky top-0 z-30 border-b border-slate-100 shadow-sm flex items-center">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-900 transition-colors hover:text-blue-600 mr-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="flex-1">
          <h1 className="text-xl font-bold text-slate-900 leading-tight">
            Case <span className="text-blue-600">{request.id}</span>
          </h1>
          
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex items-center space-x-1.5">
              <div className={`w-2 h-2 rounded-full ${
                request.status === RequestStatus.COMPLETED ? 'bg-green-500' : 
                request.status === RequestStatus.CANCELLED ? 'bg-red-500' : 'bg-blue-500 animate-pulse'
              }`}></div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                request.status === RequestStatus.COMPLETED ? 'text-green-600' : 
                request.status === RequestStatus.CANCELLED ? 'text-red-600' : 'text-blue-600'
              }`}>
                {request.status.replace('_', ' ')}
              </span>
            </div>
            <span className="text-slate-200 text-xs">|</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">
              Updated {new Date(sortedUpdates[0]?.timestamp || request.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-40 space-y-4">
        
        {/* SECTION 1: Maintenance Appointment Interaction */}
        {request.status !== RequestStatus.COMPLETED && request.status !== RequestStatus.CANCELLED && (
          <section className={`bg-[#0a1f3d] text-white p-5 rounded-[28px] shadow-2xl relative overflow-hidden transition-all duration-500 ease-in-out ${isUpdatingTime ? 'max-h-[1000px]' : 'max-h-[320px]'}`}>
            
            {/* Context Header */}
            <div className="flex justify-between items-start mb-2">
              <div className="space-y-0.5">
                <h3 className="text-[10px] font-bold uppercase tracking-[1.5px] text-white/40">
                  Maintenance Appointment
                </h3>
                {isUpdatingTime && (
                  <p className="text-[18px] font-bold leading-tight text-blue-400">
                    {isInitial ? 'When are you available?' : 'Reschedule a new time'}
                  </p>
                )}
              </div>
              
              <button 
                onClick={() => setIsUpdatingTime(!isUpdatingTime)} 
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${isUpdatingTime ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white/10 text-blue-400'}`}
              >
                {isUpdatingTime ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Content Snapshot */}
            <div className={`space-y-0.5 mt-1 mb-4 transition-opacity ${isUpdatingTime ? 'opacity-60' : 'opacity-100'}`}>
              {!isInitial ? (
                <>
                  <p className="font-medium uppercase tracking-widest text-[16px] text-white/60 transition-all">
                    {appointment?.day || 'Pending'}
                  </p>
                  <p className="font-bold leading-none tracking-tight text-[36px] transition-all">
                    {appointment?.date || 'Schedule'}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold leading-none tracking-tight text-[32px] mt-1">Awaiting scheduling</p>
                  <p className="text-[13px] font-medium text-white/50">Sharing preferences helps us plan better.</p>
                </>
              )}
              
              <div className={`inline-flex items-center px-3 py-1.5 bg-white/10 rounded-lg border border-white/10 transition-all ${isUpdatingTime ? 'mt-1.5' : 'mt-3'}`}>
                <svg className="w-3.5 h-3.5 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className={`font-bold text-white transition-all ${isUpdatingTime ? 'text-[12px]' : 'text-[14px]'}`}>
                  {isInitial ? 'Preferences not yet shared' : (appointment?.time || 'Awaiting confirmation')}
                </p>
              </div>
            </div>
            
            {!isUpdatingTime ? (
              <div className="pt-1">
                <div className="h-px bg-white/10 w-full mb-4" />
                <button 
                  onClick={() => setIsUpdatingTime(true)}
                  className="w-full bg-transparent border border-white/40 hover:bg-white/10 text-white py-3 rounded-xl font-bold text-[14px] transition-all flex items-center justify-center space-x-2 active:scale-[0.98]"
                >
                  <span>{isInitial ? 'Share availability' : 'Request a New Time'}</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="h-px bg-white/10 w-full" />
                
                {/* DATE SELECTOR */}
                <div>
                  <h4 className="text-[10px] font-bold text-white/50 uppercase tracking-[2px] mb-3">
                    1. Select {isInitial ? 'Preferred Dates' : 'Date'}
                  </h4>
                  <div className="grid grid-cols-4 gap-2">
                    {RESCHEDULE_DAYS.map((day, i) => {
                      const isSelected = selectedDays.includes(i);
                      return (
                        <button 
                          key={i}
                          onClick={(e) => toggleDay(e, i, day.available)}
                          className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 ${
                            isSelected 
                              ? 'bg-white border-white text-[#0a1f3d] shadow-lg transform scale-[1.03]' 
                              : !day.available && isInProgress
                                ? 'bg-white/5 border-white/20 text-white/30'
                                : 'bg-white/10 border-white/60 text-white hover:border-white hover:bg-white/20 active:scale-95'
                          }`}
                        >
                          <span className={`text-[10px] font-bold mb-0.5 ${isSelected ? 'text-[#0a1f3d]' : 'text-inherit'}`}>{day.label}</span>
                          <span className={`text-[12px] font-bold whitespace-nowrap ${isSelected ? 'text-[#0a1f3d]/70' : 'text-inherit opacity-60'}`}>{day.date}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* WINDOW SELECTOR */}
                <div>
                  <h4 className="text-[10px] font-bold text-white/50 uppercase tracking-[2px] mb-3">
                    2. Select {isInitial ? 'Preferred Windows' : 'Window'}
                  </h4>
                  <div className="space-y-2">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = selectedSlots.includes(slot.id);
                      return (
                        <button 
                          key={slot.id}
                          onClick={(e) => toggleSlot(e, slot.id, slot.available)}
                          className={`w-full p-4 rounded-xl border-2 text-left transition-all font-bold text-[14px] flex items-center justify-between ${
                            isSelected 
                              ? 'bg-white border-white text-[#0a1f3d] shadow-lg' 
                              : !slot.available && isInProgress
                                ? 'bg-white/5 border-white/20 text-white/30'
                                : 'bg-white/10 border-white/60 text-white hover:border-white hover:bg-white/20 active:scale-95'
                          }`}
                        >
                          <span>{slot.label}</span>
                          {isSelected && (
                            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    disabled={selectedSlots.length === 0 || selectedDays.length === 0}
                    onClick={handleConfirmTimeSelection}
                    className={`w-full py-4 rounded-xl font-bold text-[15px] transition-all shadow-xl ${
                      selectedSlots.length > 0 && selectedDays.length > 0
                        ? 'bg-blue-500 text-white active:scale-[0.98] ring-4 ring-blue-500/20' 
                        : 'bg-white/5 text-white/20 border border-white/10 cursor-not-allowed'
                    }`}
                  >
                    {isInitial ? 'Confirm Preferences' : 'Confirm Selection'}
                  </button>
                  <p className="text-[9px] text-white/40 text-center mt-3 leading-relaxed px-8 font-medium">
                    {isInitial 
                      ? "Awaiting confirmation. Our team will verify these preferences and notify you when a technician is assigned."
                      : "Our maintenance lead will review these preferences and update your case within 24 hours."
                    }
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: Original Submission Snapshot */}
        <section className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
          <button 
            onClick={() => setShowFullSubmission(!showFullSubmission)}
            className="w-full p-6 flex justify-between items-center hover:bg-slate-50 transition-colors"
          >
            <div className="text-left">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Original Submission</h3>
              <p className="text-lg font-bold text-slate-900">{request.subCategory} • Unit {request.unit}</p>
            </div>
            <div className={`p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 transition-transform ${showFullSubmission ? 'rotate-180' : ''}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          {showFullSubmission && (
            <div className="p-6 pt-0 space-y-6 animate-in slide-in-from-top duration-300">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Resident info</h4>
                  <p className="text-sm font-semibold text-slate-900">{request.residentName}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Permission to Enter</h4>
                  <p className="text-sm font-semibold text-slate-900">{request.permissionToEnter ? 'Yes' : 'No'}</p>
                </div>
              </div>
              
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Problem Description</h4>
                <p className="text-sm font-medium text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {request.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Animal(s) present</h4>
                  <p className="text-sm font-semibold text-slate-900">{request.hasAnimals ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Urgency</h4>
                  <p className="text-sm font-semibold text-slate-900">{request.isUrgent ? 'Emergency' : 'Standard'}</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 3: Case Activity */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[1.5px]">Case Activity</h3>
            {!isHistorical && (
              <button 
                onClick={() => setShowAddUpdateModal(true)}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg shadow-blue-100 transition-all active:scale-95 group"
              >
                <svg className="w-4 h-4 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="text-[10px] font-bold uppercase tracking-wider">Add Update</span>
              </button>
            )}
          </div>
          
          <div className="space-y-6 relative ml-4 pl-6 border-l-2 border-slate-100">
            {sortedUpdates.map((update, index) => {
              const isStaff = update.author === 'STAFF';
              const isMostRecent = index === 0;
              
              return (
                <div key={update.id} className="relative mb-8 animate-in slide-in-from-top-2 duration-300">
                  <div className={`absolute -left-[33px] top-1 w-4 h-4 rounded-full border-4 border-slate-50 ${
                    isMostRecent ? (isHistorical ? 'bg-slate-400 ring-4 ring-slate-100' : 'bg-blue-600 ring-4 ring-blue-50') : 'bg-slate-300'
                  }`}></div>

                  <div className={`p-5 rounded-[24px] border transition-all ${
                    isStaff 
                      ? 'bg-white border-slate-100 shadow-sm' 
                      : 'bg-slate-100 border-transparent text-slate-700'
                  }`}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        {isStaff && (
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
                            <img src={update.authorPhoto || `https://i.pravatar.cc/50?u=${update.authorName}`} alt="" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <span className={`text-[10px] font-bold tracking-wider uppercase ${isStaff ? 'text-[#0a1f3d]' : 'text-slate-500'}`}>
                          {isStaff ? (update.authorName || 'Maintenance Staff') : 'Resident Update'}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {new Date(update.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {new Date(update.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed font-semibold">
                      {update.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cancel Action */}
        {request.status !== RequestStatus.COMPLETED && request.status !== RequestStatus.CANCELLED && (
          <div className="pt-8 pb-4">
            <button 
              className="w-full py-4 text-red-500 font-bold text-sm bg-red-50 rounded-2xl border border-red-100 active:bg-red-100 transition-colors"
              onClick={() => setShowCancelModal(true)}
            >
              Cancel Request
            </button>
          </div>
        )}
      </div>

      {/* Update Submission Modal */}
      {showAddUpdateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowAddUpdateModal(false)}
          ></div>
          <div className="bg-white w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl relative z-10 animate-in slide-in-from-bottom-10 duration-500">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Add Case Update</h3>
                  <p className="text-xs text-slate-500 mt-1">Share news or photos with the team</p>
                </div>
                <button onClick={() => setShowAddUpdateModal(false)} className="p-2 text-slate-400 bg-slate-50 rounded-full hover:bg-slate-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Note / Comment</label>
                  <textarea 
                    rows={4}
                    autoFocus
                    placeholder="Type your message here..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-400 outline-none text-slate-900 font-semibold resize-none transition-all"
                    value={updateText}
                    onChange={(e) => setUpdateText(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Add Photo</label>
                  <button className="w-full border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-slate-50 hover:border-blue-300 group transition-all">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-slate-600">Take or Upload Photo</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex space-x-3">
              <button 
                onClick={() => setShowAddUpdateModal(false)}
                className="flex-1 py-4 text-slate-500 font-bold text-sm bg-white border border-slate-200 rounded-2xl active:bg-slate-100 transition-all"
              >
                Discard
              </button>
              <button 
                disabled={!updateText.trim()}
                onClick={handleSend}
                className={`flex-[2] py-4 rounded-2xl font-bold text-sm shadow-xl transition-all ${
                  updateText.trim() ? 'bg-[#0a1f3d] text-white shadow-[#0a1f3d]/10 active:scale-95' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Post Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowCancelModal(false)}
          ></div>
          <div className="bg-white w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 fade-in duration-300">
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Cancel this request?</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Cancellation is final. If the issue persists, you will need to open a new case.
              </p>
            </div>
            <div className="flex flex-col p-6 pt-0 space-y-3">
              <button onClick={handleConfirmCancel} className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold text-[15px] shadow-lg shadow-red-100 active:scale-[0.98] transition-all">Yes, Cancel Request</button>
              <button onClick={() => setShowCancelModal(false)} className="w-full py-4 text-slate-500 font-bold text-[15px] hover:bg-slate-50 rounded-2xl transition-colors">Keep Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestDetailView;

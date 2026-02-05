
import React from 'react';
import { AppView } from '../types';

interface DashboardViewProps {
  onNavigate: (view: AppView) => void;
  activeRequestsCount: number;
}

const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, activeRequestsCount }) => {
  return (
    <div className="p-6 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <p className="text-slate-500 text-sm">Wednesday, February 4</p>
          <h1 className="text-2xl font-bold text-slate-900">Hello, Shiyu</h1>
        </div>
        <div className="flex space-x-3">
          <button className="p-2 bg-white rounded-full shadow-sm border border-slate-100">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </button>
          <button className="p-2 bg-white rounded-full shadow-sm border border-slate-100">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        </div>
      </header>

      {/* Rent Card */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-slate-900">Rent Payment</h2>
          <p className="text-xs text-slate-500 mt-1 max-w-[200px]">Next payment due March 1st. You have 2,450 Bilt points.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-blue-100 active:scale-95 transition-transform">Pay</button>
      </div>

      {/* Maintenance Quick Access */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-slate-900">Dashboard</h3>
        
        <button 
          onClick={() => onNavigate('REQUEST_LIST')}
          className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center group active:bg-slate-50 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
          <div className="text-left flex-1">
            <h4 className="font-semibold text-slate-900 flex items-center">
              Maintenance 
              {activeRequestsCount > 0 && (
                <span className="ml-2 bg-orange-100 text-orange-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                  {activeRequestsCount} Active
                </span>
              )}
            </h4>
            <p className="text-sm text-slate-500">Track status or submit new request</p>
          </div>
          <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

        <button className="w-full bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center group active:bg-slate-50 transition-colors">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mr-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          </div>
          <div className="text-left flex-1">
            <h4 className="font-semibold text-slate-900">Community Info</h4>
            <p className="text-sm text-slate-500">Events, maps, and staff directory</p>
          </div>
          <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      {/* Resident Perks (New visual section) */}
      <section className="mt-10">
        <h3 className="font-bold text-lg text-slate-900 mb-4">Resident Perks</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          <div className="min-w-[160px] bg-slate-900 text-white p-4 rounded-2xl relative overflow-hidden">
             <div className="relative z-10">
               <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Local Dining</p>
               <h4 className="font-semibold text-sm leading-tight">20% Off at Blue Bottle</h4>
             </div>
             <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white opacity-10 rounded-full blur-xl"></div>
          </div>
          <div className="min-w-[160px] bg-blue-100 text-blue-900 p-4 rounded-2xl">
             <p className="text-[10px] text-blue-500 font-bold uppercase mb-1">Health</p>
             <h4 className="font-semibold text-sm leading-tight">Free Yoga Saturdays</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardView;

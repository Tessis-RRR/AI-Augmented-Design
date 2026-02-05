
import React, { useState } from 'react';
import { MaintenanceRequest, RequestStatus } from '../types';

interface CreateRequestViewProps {
  onCancel: () => void;
  onSubmit: (request: MaintenanceRequest) => void;
}

const CATEGORIES = [
  { id: 'appliance', label: 'Appliance Repair', icon: '🛠️' },
  { id: 'exterior', label: 'Building Exterior', icon: '🏠' },
  { id: 'interior', label: 'Building Interior', icon: '🏗️' },
  { id: 'cabinets', label: 'Cabinets & Drawers', icon: '🗄️' },
  { id: 'amenities', label: 'Community Amenities', icon: '🎾' },
  { id: 'electrical', label: 'Electrical Repair', icon: '⚡' },
];

const CreateRequestView: React.FC<CreateRequestViewProps> = ({ onCancel, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [description, setDescription] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  const handleSubmit = () => {
    // Added missing required properties from MaintenanceRequest interface
    const newRequest: MaintenanceRequest = {
      id: `REQ-${Math.floor(Math.random() * 1000)}`,
      category,
      subCategory: subCategory || category,
      description,
      status: RequestStatus.RECEIVED,
      createdAt: new Date().toISOString(),
      isUrgent,
      // Adding missing properties required by MaintenanceRequest interface
      residentName: 'Shiyu Zhang',
      unit: '408',
      isFirstTime: true,
      permissionToEnter: true,
      hasAnimals: false,
      entryNotes: '-',
      updates: [
        { 
          id: 'init', 
          timestamp: new Date().toISOString(), 
          title: 'Request Submitted', 
          message: 'Your request is in our system and will be reviewed shortly.', 
          status: RequestStatus.RECEIVED,
          author: 'RESIDENT'
        }
      ]
    };
    onSubmit(newRequest);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="mb-2">
              <h2 className="text-2xl font-bold text-slate-900">What needs fixing?</h2>
              <p className="text-slate-500 text-sm mt-1">Select the most relevant category</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setCategory(cat.label); setStep(2); }}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all ${
                    category === cat.label 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-slate-100 bg-white shadow-sm hover:border-blue-200'
                  }`}
                >
                  <span className="text-3xl mb-3">{cat.icon}</span>
                  <span className="text-xs font-bold text-center leading-tight text-slate-700">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="p-6 space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-2">
              <h2 className="text-2xl font-bold text-slate-900">Tell us more</h2>
              <p className="text-slate-500 text-sm mt-1">Providing details helps us fix it faster</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Issue Location</label>
                <input 
                  type="text" 
                  placeholder="e.g. Living room, Guest bathroom"
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none text-slate-900 font-medium"
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Description</label>
                <textarea 
                  rows={4}
                  placeholder="What is happening? Any specific noises or leaks?"
                  className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none text-slate-900 font-medium resize-none"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Emergency Request?</h4>
                  <p className="text-[10px] text-slate-500">Fire, flood, or loss of heat/AC.</p>
                </div>
                <button 
                  onClick={() => setIsUrgent(!isUrgent)}
                  className={`w-12 h-6 rounded-full relative transition-colors ${isUrgent ? 'bg-red-500' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isUrgent ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <button 
                onClick={() => setStep(1)}
                className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600"
              >
                Back
              </button>
              <button 
                onClick={handleSubmit}
                disabled={!description}
                className={`flex-[2] py-4 rounded-2xl font-bold shadow-lg transition-all ${
                  description ? 'bg-blue-600 text-white shadow-blue-100 active:scale-95' : 'bg-slate-100 text-slate-400'
                }`}
              >
                Submit Request
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-full bg-white flex flex-col">
      <header className="px-6 pt-10 pb-4 flex justify-between items-center border-b border-slate-50">
        <h1 className="text-lg font-bold text-slate-900">New Request</h1>
        <button onClick={onCancel} className="text-blue-600 font-semibold text-sm">Cancel</button>
      </header>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100 flex">
        <div className={`h-full bg-blue-600 transition-all duration-500 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
      </div>

      <div className="flex-1">
        {renderStep()}
      </div>
    </div>
  );
};

export default CreateRequestView;

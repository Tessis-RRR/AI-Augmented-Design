
import React, { useState } from 'react';
import { AppView, MaintenanceRequest, RequestStatus } from './types';
import DashboardView from './views/DashboardView';
import RequestListView from './views/RequestListView';
import CreateRequestView from './views/CreateRequestView';
import RequestDetailView from './views/RequestDetailView';
import NotificationView from './views/NotificationView';
import Navigation from './components/Navigation';

const INITIAL_REQUESTS: MaintenanceRequest[] = [
  {
    id: 'REQ-408',
    category: 'Cabinets and Drawers',
    subCategory: 'Kitchen',
    description: 'A wooden piece came apart.',
    status: RequestStatus.IN_PROGRESS,
    createdAt: '2024-02-04T01:05:00Z',
    scheduledWindow: 'Tuesday, Feb 6 • 10:00 AM - 12:00 PM',
    assignedStaff: {
      name: 'Alex Rivera',
      photo: 'https://i.pravatar.cc/150?u=alex',
      role: 'Maintenance Lead',
      isVerified: true,
    },
    isUrgent: false,
    residentName: 'Shiyu Zhang',
    unit: '408',
    isFirstTime: false,
    permissionToEnter: true,
    hasAnimals: false,
    entryNotes: '-',
    updates: [
      { 
        id: '1', 
        timestamp: '2024-02-04T01:05:00Z', 
        title: 'Request Submitted', 
        message: 'Your request for Kitchen Cabinets is in our system.', 
        status: RequestStatus.RECEIVED,
        author: 'RESIDENT'
      },
      { 
        id: '2', 
        timestamp: '2024-02-04T09:15:00Z', 
        title: 'Reviewed by Alex', 
        message: 'Hi Shiyu, I have seen your request regarding the wooden piece. I will bring some wood glue and clamps to secure it. See you Tuesday!', 
        status: RequestStatus.REVIEWED,
        author: 'STAFF',
        authorName: 'Alex Rivera',
        authorPhoto: 'https://i.pravatar.cc/150?u=alex'
      },
      { 
        id: '3', 
        timestamp: '2024-02-06T05:05:00Z', 
        title: 'Appointment Scheduled', 
        message: 'He scheduled the maintenance appointment for Tuesday, Feb 6 • 10:00 AM - 12:00 PM.', 
        status: RequestStatus.IN_PROGRESS,
        author: 'STAFF',
        authorName: 'Alex Rivera',
        authorPhoto: 'https://i.pravatar.cc/150?u=alex'
      },
    ]
  },
  {
    id: 'REQ-201',
    category: 'Electrical Repair',
    subCategory: 'Living Room',
    description: 'Flickering light fixture in the main living area.',
    status: RequestStatus.RECEIVED,
    createdAt: '2024-02-07T14:30:00Z',
    isUrgent: false,
    residentName: 'Shiyu Zhang',
    unit: '408',
    isFirstTime: false,
    permissionToEnter: true,
    hasAnimals: false,
    entryNotes: 'Please ring doorbell first.',
    updates: [
      { 
        id: '1', 
        timestamp: '2024-02-07T14:30:00Z', 
        title: 'Request Submitted', 
        message: 'Request received. Our team will review this shortly.', 
        status: RequestStatus.RECEIVED,
        author: 'RESIDENT'
      }
    ]
  },
  {
    id: 'REQ-302',
    category: 'Window Screen',
    subCategory: 'Bedroom',
    description: 'Mesh screen is loose and falling out of the frame.',
    status: RequestStatus.RECEIVED,
    createdAt: '2024-02-08T09:00:00Z',
    isUrgent: false,
    residentName: 'Shiyu Zhang',
    unit: '408',
    isFirstTime: false,
    permissionToEnter: true,
    hasAnimals: false,
    entryNotes: '-',
    updates: [
      { 
        id: '1', 
        timestamp: '2024-02-08T09:00:00Z', 
        title: 'Request Submitted', 
        message: 'System has acknowledged your window repair request.', 
        status: RequestStatus.RECEIVED,
        author: 'RESIDENT'
      }
    ]
  },
  {
    id: 'REQ-105',
    category: 'Plumbing Repair',
    subCategory: 'Kitchen Sink',
    description: 'Minor leak coming from the base of the faucet.',
    status: RequestStatus.COMPLETED,
    createdAt: '2024-01-15T09:00:00Z',
    isUrgent: false,
    residentName: 'Shiyu Zhang',
    unit: '408',
    isFirstTime: false,
    permissionToEnter: true,
    hasAnimals: false,
    entryNotes: '-',
    updates: [
      { 
        id: '1', 
        timestamp: '2024-01-15T09:00:00Z', 
        title: 'Request Submitted', 
        message: 'Leak reported in kitchen sink.', 
        status: RequestStatus.RECEIVED,
        author: 'RESIDENT'
      },
      { 
        id: '2', 
        timestamp: '2024-01-16T11:00:00Z', 
        title: 'Job Completed', 
        message: 'Faucet base tightened and seals replaced. Leak resolved.', 
        status: RequestStatus.COMPLETED,
        author: 'STAFF',
        authorName: 'Marcus Chen',
        authorPhoto: 'https://i.pravatar.cc/150?u=marcus'
      }
    ]
  },
  {
    id: 'REQ-099',
    category: 'Interior Door',
    subCategory: 'Bedroom Door',
    description: 'Door handle is loose and wobbling.',
    status: RequestStatus.CANCELLED,
    createdAt: '2024-01-10T14:00:00Z',
    isUrgent: false,
    residentName: 'Shiyu Zhang',
    unit: '408',
    isFirstTime: false,
    permissionToEnter: true,
    hasAnimals: false,
    entryNotes: '-',
    updates: [
      { 
        id: '1', 
        timestamp: '2024-01-10T14:00:00Z', 
        title: 'Request Submitted', 
        message: 'Need help tightening bedroom door handle.', 
        status: RequestStatus.RECEIVED,
        author: 'RESIDENT'
      },
      { 
        id: '2', 
        timestamp: '2024-01-10T16:30:00Z', 
        title: 'Cancelled', 
        message: 'Resident fixed it themselves and requested to close the case.', 
        status: RequestStatus.CANCELLED,
        author: 'RESIDENT'
      }
    ]
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('DASHBOARD');
  const [requests, setRequests] = useState<MaintenanceRequest[]>(INITIAL_REQUESTS);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

  const handleCreateRequest = (newRequest: MaintenanceRequest) => {
    setRequests([newRequest, ...requests]);
    setCurrentView('REQUEST_LIST');
  };

  const handleAddUpdate = (requestId: string, message: string, author: 'RESIDENT' | 'STAFF' = 'RESIDENT') => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const newUpdate = {
          id: Math.random().toString(),
          timestamp: new Date().toISOString(),
          title: author === 'RESIDENT' ? 'Resident Update' : 'Staff Update',
          message: message,
          status: req.status,
          author: author,
          authorName: author === 'STAFF' ? (req.assignedStaff?.name || 'Maintenance Staff') : undefined,
          authorPhoto: author === 'STAFF' ? req.assignedStaff?.photo : undefined
        };
        return { ...req, updates: [...req.updates, newUpdate] };
      }
      return req;
    }));
  };

  const handleReschedule = (requestId: string, newWindow: string) => {
    setRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, scheduledWindow: newWindow };
      }
      return req;
    }));
  };

  const selectedRequest = requests.find(r => r.id === selectedRequestId);

  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <DashboardView onNavigate={setCurrentView} activeRequestsCount={requests.filter(r => r.status !== RequestStatus.COMPLETED && r.status !== RequestStatus.CANCELLED).length} />;
      case 'REQUEST_LIST':
        return (
          <RequestListView 
            requests={requests} 
            onSelect={(id) => { setSelectedRequestId(id); setCurrentView('REQUEST_DETAIL'); }} 
            onCreate={() => setCurrentView('CREATE_REQUEST')}
            onBack={() => setCurrentView('DASHBOARD')}
          />
        );
      case 'CREATE_REQUEST':
        return <CreateRequestView onCancel={() => setCurrentView('REQUEST_LIST')} onSubmit={handleCreateRequest} />;
      case 'REQUEST_DETAIL':
        return selectedRequest ? (
          <RequestDetailView 
            request={selectedRequest} 
            onBack={() => setCurrentView('REQUEST_LIST')} 
            onAddUpdate={(msg, author) => handleAddUpdate(selectedRequest.id, msg, author)} 
            onReschedule={(newTime) => handleReschedule(selectedRequest.id, newTime)}
          />
        ) : null;
      case 'NOTIFICATIONS':
        return <NotificationView onBack={() => setCurrentView('DASHBOARD')} />;
      default:
        return <DashboardView onNavigate={setCurrentView} activeRequestsCount={0} />;
    }
  };

  return (
    <div className="mobile-container flex flex-col h-screen overflow-hidden">
      <main className="flex-1 overflow-y-auto relative bg-slate-50">
        {renderView()}
      </main>
      {currentView !== 'CREATE_REQUEST' && (
        <Navigation currentView={currentView} onNavigate={setCurrentView} />
      )}
    </div>
  );
};

export default App;

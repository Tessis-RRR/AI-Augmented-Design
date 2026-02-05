
export enum RequestStatus {
  RECEIVED = 'RECEIVED',
  REVIEWED = 'REVIEWED',
  ASSIGNED = 'ASSIGNED',
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface MaintenanceUpdate {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  status: RequestStatus;
  author: 'RESIDENT' | 'STAFF';
  authorName?: string;
  authorPhoto?: string;
}

export interface MaintenanceRequest {
  id: string;
  category: string;
  subCategory: string;
  description: string;
  status: RequestStatus;
  createdAt: string;
  scheduledWindow?: string;
  assignedStaff?: {
    name: string;
    photo: string;
    role: string;
    isVerified: boolean;
  };
  isUrgent: boolean;
  updates: MaintenanceUpdate[];
  // Original Submission Fields
  residentName: string;
  unit: string;
  isFirstTime: boolean;
  permissionToEnter: boolean;
  hasAnimals: boolean;
  entryNotes: string;
}

export type AppView = 'DASHBOARD' | 'REQUEST_LIST' | 'CREATE_REQUEST' | 'REQUEST_DETAIL' | 'NOTIFICATIONS';

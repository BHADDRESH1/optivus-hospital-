export enum Role {
  ADMIN = 'Admin',
  HOSPITAL_HEAD = 'Hospital Head',
  SUPERVISOR = 'Supervisor',
  TECHNICIAN = 'Technician'
}

export enum Status {
  COMPLETED = 'Completed',
  PENDING = 'Pending',
  OVERDUE = 'Overdue',
  SCHEDULED = 'Scheduled',
  IN_PROGRESS = 'In Progress',
  ESCALATED = 'Escalated',
  INACTIVE = 'Inactive'
}

export enum AiStatus {
  PROCESSING = 'Processing',
  VERIFIED = 'Verified',
  REJECTED = 'Rejected',
  NEEDS_REVIEW = 'Needs Review'
}

export interface Equipment {
  id: string;
  name: string;
  department: string;
  location: string;
  vendor: string;
  nextServiceDate: string;
  status: Status;
  technician: string;
  model: string;
  serial: string;
  purchaseDate?: string;
  purchaseCost?: string;
  warrantyExpiry?: string;
  lifeExpectancy?: string;
}

export interface Task {
  id: string;
  equipmentName: string;
  technician: string;
  dueDate: string;
  status: Status;
  whatsappStatus: 'Sent' | 'Delivered' | 'Read' | 'Failed';
  aiStatus: AiStatus;
}

export interface Technician {
  id: string;
  name: string;
  department: string;
  whatsapp: string;
  totalTasks: number;
  onTimeScore: number; // Percentage
  status: 'Active' | 'Inactive';
}

export interface Alert {
  id: string;
  equipment: string;
  issue: string;
  daysOverdue: number;
  level: 'Technician' | 'Supervisor' | 'Vendor' | 'Management';
  escalatedTo: string;
}

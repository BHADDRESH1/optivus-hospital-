import { AiStatus, Alert, Equipment, Status, Task, Technician, Role } from "./types";
import { 
  Activity, 
  AlertTriangle, 
  BarChart3, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText, 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  Stethoscope, 
  Users,
  Zap
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: Role[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR, Role.TECHNICIAN] },
  { label: 'Equipment List', path: '/equipment', icon: Stethoscope, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR, Role.TECHNICIAN] },
  { label: 'Registration', path: '/equipment/new', icon: FileText, roles: [Role.ADMIN, Role.SUPERVISOR] },
  { label: 'Calendar', path: '/calendar', icon: Calendar, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR, Role.TECHNICIAN] },
  { label: 'Tasks', path: '/tasks', icon: CheckCircle2, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR, Role.TECHNICIAN] },
  { label: 'AI Verification', path: '/verification', icon: MessageSquare, roles: [Role.ADMIN, Role.SUPERVISOR] },
  { label: 'Alerts', path: '/alerts', icon: AlertTriangle, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR] },
  { label: 'Predictive', path: '/predictive', icon: Zap, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR] },
  { label: 'Reports', path: '/reports', icon: BarChart3, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR] },
  { label: 'Team', path: '/team', icon: Users, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR] },
  { label: 'Settings', path: '/settings', icon: Settings, roles: [Role.ADMIN, Role.HOSPITAL_HEAD, Role.SUPERVISOR, Role.TECHNICIAN] },
];

export const MOCK_EQUIPMENT: Equipment[] = [
  { 
    id: 'EQ-1001', 
    name: 'MRI Scanner GE-300', 
    department: 'Radiology', 
    location: 'Room 101', 
    vendor: 'GE Healthcare', 
    nextServiceDate: '2024-06-15', 
    status: Status.COMPLETED, 
    technician: 'John Doe', 
    model: 'Signa Explorer', 
    serial: 'SN839219',
    purchaseDate: '2019-03-10',
    purchaseCost: '$1,200,000',
    warrantyExpiry: '2024-03-10',
    lifeExpectancy: '10 Years'
  },
  { 
    id: 'EQ-1002', 
    name: 'Ventilator Hamilton C1', 
    department: 'ICU', 
    location: 'Bed 4', 
    vendor: 'Hamilton Medical', 
    nextServiceDate: '2024-05-20', 
    status: Status.OVERDUE, 
    technician: 'Sarah Smith', 
    model: 'C1 Neo', 
    serial: 'H77382',
    purchaseDate: '2021-08-15',
    purchaseCost: '$25,000',
    warrantyExpiry: '2023-08-15',
    lifeExpectancy: '7 Years'
  },
  { 
    id: 'EQ-1003', 
    name: 'X-Ray Machine', 
    department: 'Radiology', 
    location: 'Room 104', 
    vendor: 'Philips', 
    nextServiceDate: '2024-05-28', 
    status: Status.PENDING, 
    technician: 'Mike Ross', 
    model: 'DigitalDiagnost', 
    serial: 'PH99281',
    purchaseDate: '2020-11-20',
    purchaseCost: '$180,000',
    warrantyExpiry: '2025-11-20',
    lifeExpectancy: '12 Years'
  },
  { 
    id: 'EQ-1004', 
    name: 'Anesthesia Workstation', 
    department: 'Surgery', 
    location: 'OT 2', 
    vendor: 'Dräger', 
    nextServiceDate: '2024-06-01', 
    status: Status.SCHEDULED, 
    technician: 'John Doe', 
    model: 'Atlan A350', 
    serial: 'DR44512',
    purchaseDate: '2022-02-05',
    purchaseCost: '$45,000',
    warrantyExpiry: '2025-02-05',
    lifeExpectancy: '8 Years'
  },
];

export const MOCK_TASKS: Task[] = [
  { id: 'TSK-501', equipmentName: 'MRI Scanner GE-300', technician: 'John Doe', dueDate: '2024-05-15', status: Status.COMPLETED, whatsappStatus: 'Read', aiStatus: AiStatus.VERIFIED },
  { id: 'TSK-502', equipmentName: 'Ventilator Hamilton C1', technician: 'Sarah Smith', dueDate: '2024-05-20', status: Status.OVERDUE, whatsappStatus: 'Delivered', aiStatus: AiStatus.REJECTED },
  { id: 'TSK-503', equipmentName: 'Defibrillator', technician: 'Mike Ross', dueDate: '2024-05-22', status: Status.IN_PROGRESS, whatsappStatus: 'Sent', aiStatus: AiStatus.PROCESSING },
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'ALT-001', equipment: 'Ventilator Hamilton C1', issue: 'Preventive Maintenance Overdue', daysOverdue: 5, level: 'Supervisor', escalatedTo: 'Dr. House' },
  { id: 'ALT-002', equipment: 'ECG Machine', issue: 'Sensor Malfunction Reported', daysOverdue: 2, level: 'Technician', escalatedTo: 'Sarah Smith' },
];

export const MOCK_TECHS: Technician[] = [
  { id: 'T-01', name: 'John Doe', department: 'Radiology', whatsapp: '+1 555 0101', totalTasks: 45, onTimeScore: 98, status: 'Active' },
  { id: 'T-02', name: 'Sarah Smith', department: 'ICU/Critical', whatsapp: '+1 555 0102', totalTasks: 32, onTimeScore: 85, status: 'Active' },
];

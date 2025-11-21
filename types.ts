

export enum TicketStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  PENDING = 'Pending',
  RESOLVED = 'Resolved',
  CLOSED = 'Closed'
}

export enum TicketPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export enum TicketCategory {
  IT_SUPPORT = 'IT Support',
  FACILITIES = 'Facilities',
  HR = 'Human Resources',
  DEALER_OPS = 'Dealer Operations',
  SALES_SUPPORT = 'Sales Support',
  MECHANICAL = 'Mechanical Issue',
  ELECTRICAL = 'Electrical Fault',
  OTHER = 'Other'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer' | 'technician';
  department: string;
  avatarUrl: string;
  password?: string; // Added for simulated backend auth
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  isInternal?: boolean;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  createdAt: string;
  updatedAt: string;
  requester: User;
  assignedTo?: User;
  comments: Comment[];
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  resolvedTickets: number;
  avgResponseTime: string; // e.g., "2h 15m"
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: number;
}

export interface SystemLog {
  id: string;
  action: string;
  details: string;
  performedBy: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error';
}
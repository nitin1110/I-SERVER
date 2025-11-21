

import { User, Ticket, TicketStatus, TicketPriority, TicketCategory, Comment, SystemLog } from '../types';

const USERS_KEY = 'iserve_users';
const TICKETS_KEY = 'iserve_tickets';
const LOGS_KEY = 'iserve_logs';

// --- Initial Mock Data (Seeds the DB) ---
const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Rajesh Kumar', email: 'user@ms.com', role: 'customer', department: 'Sales', avatarUrl: '', password: 'user123' },
  { id: 'u2', name: 'Anita Singh', email: 'anita.s@ms.com', role: 'customer', department: 'HR', avatarUrl: '', password: 'user123' },
  { id: 'tech1', name: 'Suresh Patel', email: 'tech@ms.com', role: 'technician', department: 'Maintenance', avatarUrl: '', password: 'tech123' },
  { id: 'admin1', name: 'Vikram Malhotra', email: 'admin@ms.com', role: 'admin', department: 'Admin', avatarUrl: '', password: 'admin123' },
];

const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'INC-2024-001',
    subject: 'VPN Connection Failing',
    description: 'Unable to connect to corporate VPN from remote location since morning update.',
    status: TicketStatus.OPEN,
    priority: TicketPriority.HIGH,
    category: TicketCategory.IT_SUPPORT,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    requester: INITIAL_USERS[0],
    assignedTo: INITIAL_USERS[2],
    comments: []
  },
  {
    id: 'INC-2024-002',
    subject: 'Printer Jam on 3rd Floor',
    description: 'Main corridor printer is stuck.',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.MEDIUM,
    category: TicketCategory.FACILITIES,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    requester: INITIAL_USERS[1],
    assignedTo: INITIAL_USERS[2],
    comments: []
  },
  {
    id: 'INC-2024-003',
    subject: 'SAP Access Request',
    description: 'Need access to SAP module MM for new joinee.',
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.LOW,
    category: TicketCategory.IT_SUPPORT,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    requester: INITIAL_USERS[0],
    comments: []
  }
];

// --- Internal Helpers ---
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const addLogEntry = (action: string, details: string, performedBy: string, type: 'info'|'warning'|'error' = 'info') => {
  try {
    const logsStr = localStorage.getItem(LOGS_KEY);
    const logs: SystemLog[] = logsStr ? JSON.parse(logsStr) : [];
    
    const newLog: SystemLog = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      action,
      details,
      performedBy,
      timestamp: new Date().toISOString(),
      type
    };
    
    // Keep only last 200 logs
    const updatedLogs = [newLog, ...logs].slice(0, 200);
    localStorage.setItem(LOGS_KEY, JSON.stringify(updatedLogs));
  } catch (e) {
    console.error("Failed to write log", e);
  }
};

export const storageService = {
  init: () => {
    if (!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(TICKETS_KEY)) {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(INITIAL_TICKETS));
    }
    if (!localStorage.getItem(LOGS_KEY)) {
      localStorage.setItem(LOGS_KEY, '[]');
      addLogEntry('System Init', 'Database initialized with seed data', 'System', 'info');
    }
  },

  getUsers: async (): Promise<User[]> => {
    await delay(300);
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  },

  getTickets: async (): Promise<Ticket[]> => {
    await delay(500);
    const tickets = localStorage.getItem(TICKETS_KEY);
    return tickets ? JSON.parse(tickets) : [];
  },

  getLogs: async (): Promise<SystemLog[]> => {
    await delay(300);
    const logs = localStorage.getItem(LOGS_KEY);
    return logs ? JSON.parse(logs) : [];
  },

  purgeLogs: async (): Promise<void> => {
    await delay(500);
    localStorage.setItem(LOGS_KEY, '[]');
    addLogEntry('System Purge', 'Audit logs cleared manually', 'Admin', 'warning');
  },

  getBackup: async (): Promise<any> => {
    await delay(800);
    return {
      timestamp: new Date().toISOString(),
      users: JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
      tickets: JSON.parse(localStorage.getItem(TICKETS_KEY) || '[]'),
      logs: JSON.parse(localStorage.getItem(LOGS_KEY) || '[]')
    };
  },

  authenticate: async (email: string, password: string): Promise<User | null> => {
    await delay(600);
    const usersStr = localStorage.getItem(USERS_KEY);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    
    if (user) {
      addLogEntry('User Login', `User ${user.email} logged in successfully`, user.name, 'info');
    } else {
      addLogEntry('Login Failed', `Failed login attempt for ${email}`, 'System', 'warning');
    }
    
    return user || null;
  },

  registerUser: async (user: User): Promise<User> => {
    await delay(800);
    const usersStr = localStorage.getItem(USERS_KEY);
    const users: User[] = usersStr ? JSON.parse(usersStr) : [];
    
    if (users.find(u => u.email === user.email)) {
      throw new Error('Email already exists');
    }

    const newUser = { ...user };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    addLogEntry('User Registration', `New user registered: ${user.email} (${user.role})`, 'System', 'info');
    
    return newUser;
  },

  createTicket: async (ticket: Ticket): Promise<Ticket> => {
    await delay(600);
    const ticketsStr = localStorage.getItem(TICKETS_KEY);
    const tickets: Ticket[] = ticketsStr ? JSON.parse(ticketsStr) : [];
    
    const newTicket = { ...ticket };
    tickets.unshift(newTicket); // Add to beginning
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    
    addLogEntry('Ticket Created', `Ticket ${ticket.id} created by ${ticket.requester.name}`, ticket.requester.name, 'info');
    
    return newTicket;
  },

  updateTicket: async (ticket: Ticket): Promise<Ticket> => {
    await delay(400);
    const ticketsStr = localStorage.getItem(TICKETS_KEY);
    let tickets: Ticket[] = ticketsStr ? JSON.parse(ticketsStr) : [];
    
    // Find old ticket for diff logging (simplified)
    const oldTicket = tickets.find(t => t.id === ticket.id);
    let changeDetails = `Ticket ${ticket.id} updated`;
    if (oldTicket && oldTicket.status !== ticket.status) {
        changeDetails += `: Status changed from ${oldTicket.status} to ${ticket.status}`;
    }
    
    tickets = tickets.map(t => t.id === ticket.id ? ticket : t);
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    
    // Note: In a real app we'd pass the user who performed the action. 
    // Here we assume it's the assignee or system for simplicity in this mock.
    addLogEntry('Ticket Updated', changeDetails, ticket.assignedTo?.name || 'System', 'info');

    return ticket;
  },

  addComment: async (ticketId: string, comment: Comment): Promise<void> => {
    await delay(300);
    const ticketsStr = localStorage.getItem(TICKETS_KEY);
    let tickets: Ticket[] = ticketsStr ? JSON.parse(ticketsStr) : [];
    
    tickets = tickets.map(t => {
      if (t.id === ticketId) {
        return { ...t, comments: [...t.comments, comment] };
      }
      return t;
    });
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    
    addLogEntry('Comment Added', `Comment added to ticket ${ticketId}`, comment.author.name, 'info');
  }
};
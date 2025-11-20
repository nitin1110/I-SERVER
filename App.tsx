
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CreateTicket from './components/CreateTicket';
import TicketDetail from './components/TicketDetail';
import NotificationToast from './components/NotificationToast';
import AdminPanel from './components/AdminPanel';
import { User, Ticket, TicketStatus, TicketPriority, TicketCategory, Notification, Comment } from './types';
import { 
  LayoutDashboard, 
  PlusCircle, 
  List, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Menu, 
  X,
  User as UserIcon,
  ChevronRight,
  Filter,
  Ticket as TicketIcon,
  Sun,
  Moon
} from 'lucide-react';

// --- Mock Data ---
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Rajesh Kumar', email: 'user@ms.com', role: 'customer', department: 'Sales', avatarUrl: '' },
  { id: 'u2', name: 'Anita Singh', email: 'anita.s@ms.com', role: 'customer', department: 'HR', avatarUrl: '' },
  { id: 'tech1', name: 'Suresh Patel', email: 'tech@ms.com', role: 'technician', department: 'Maintenance', avatarUrl: '' },
  { id: 'admin1', name: 'Vikram Malhotra', email: 'admin@ms.com', role: 'admin', department: 'Admin', avatarUrl: '' },
];

const MOCK_TICKETS: Ticket[] = [
  {
    id: 'INC-2024-001',
    subject: 'VPN Connection Failing',
    description: 'Unable to connect to corporate VPN from remote location since morning update.',
    status: TicketStatus.OPEN,
    priority: TicketPriority.HIGH,
    category: TicketCategory.IT_SUPPORT,
    createdAt: '2024-05-10T09:30:00',
    updatedAt: '2024-05-10T09:30:00',
    requester: MOCK_USERS[0],
    assignedTo: MOCK_USERS[2],
    comments: []
  },
  {
    id: 'INC-2024-002',
    subject: 'Printer Jam on 3rd Floor',
    description: 'Main corridor printer is stuck.',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.MEDIUM,
    category: TicketCategory.FACILITIES,
    createdAt: '2024-05-09T14:15:00',
    updatedAt: '2024-05-10T10:00:00',
    requester: MOCK_USERS[1],
    assignedTo: MOCK_USERS[2],
    comments: []
  },
  {
    id: 'INC-2024-003',
    subject: 'SAP Access Request',
    description: 'Need access to SAP module MM for new joinee.',
    status: TicketStatus.RESOLVED,
    priority: TicketPriority.LOW,
    category: TicketCategory.IT_SUPPORT,
    createdAt: '2024-05-08T11:00:00',
    updatedAt: '2024-05-09T16:30:00',
    requester: MOCK_USERS[0],
    comments: []
  },
  {
    id: 'INC-2024-004',
    subject: 'AC Not Cooling in Conference Room B',
    description: 'Meeting scheduled at 2 PM, AC is blowing warm air.',
    status: TicketStatus.OPEN,
    priority: TicketPriority.CRITICAL,
    category: TicketCategory.FACILITIES,
    createdAt: '2024-05-10T11:45:00',
    updatedAt: '2024-05-10T11:45:00',
    requester: MOCK_USERS[3],
    comments: []
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'create' | 'list' | 'detail' | 'admin'>('dashboard');
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  // Ticket List State
  const [filterStatus, setFilterStatus] = useState<string>('All');

  // --- Session & Theme Management ---
  useEffect(() => {
    const savedUser = localStorage.getItem('iserve_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (e) {
        console.error('Failed to parse user session', e);
        localStorage.removeItem('iserve_user');
      }
    }

    // Theme Init
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  // --- Notification System ---
  const addNotification = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error') => {
    const newNote: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      timestamp: Date.now()
    };
    setNotifications(prev => [newNote, ...prev]);
    // Auto dismiss
    setTimeout(() => {
       setNotifications(prev => prev.filter(n => n.id !== newNote.id));
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // --- Email Simulation ---
  const sendSimulatedEmail = (to: string, subject: string) => {
    console.log(`[EMAIL SERVICE] Sending email to ${to}: ${subject}`);
    addNotification('Email Notification Sent', `Notification sent to ${to}`, 'info');
  };

  // --- Handlers ---
  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('iserve_user', JSON.stringify(userData));
    addNotification('Welcome Back', `Logged in as ${userData.name}`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('iserve_user');
    setView('dashboard');
    setSelectedTicketId(null);
    addNotification('Logged Out', 'You have been successfully logged out', 'info');
  };

  const handleCreateTicket = (data: any) => {
    const newTicket: Ticket = {
      id: `INC-2024-${String(tickets.length + 1).padStart(3, '0')}`,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      requester: user!,
      comments: []
    };
    setTickets([newTicket, ...tickets]);
    setView('list');
    addNotification('Ticket Created', `Ticket ${newTicket.id} created successfully`, 'success');
    sendSimulatedEmail(user!.email, `Ticket Received: ${newTicket.id}`);
    // Notify admins
    sendSimulatedEmail('admin@ms.com', `New Ticket Alert: ${newTicket.subject}`);
  };

  const handleViewTicket = (id: string) => {
    setSelectedTicketId(id);
    setView('detail');
  };

  const handleTicketUpdate = (ticketId: string, updates: Partial<Ticket>) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const updatedTicket = { ...t, ...updates, updatedAt: new Date().toISOString() };
        
        // Notifications triggers
        if (updates.status && updates.status !== t.status) {
          addNotification('Status Updated', `Ticket status changed to ${updates.status}`, 'info');
          sendSimulatedEmail(t.requester.email, `Ticket ${t.id} Update: Status is now ${updates.status}`);
        }
        
        if (updates.assignedTo && updates.assignedTo.id !== t.assignedTo?.id) {
           addNotification('Ticket Assigned', `Assigned to ${updates.assignedTo.name}`, 'info');
           sendSimulatedEmail(updates.assignedTo.email, `You have been assigned ticket ${t.id}`);
        }
        
        return updatedTicket;
      }
      return t;
    }));
    addNotification('Success', 'Ticket updated successfully', 'success');
  };

  const handleAddComment = (ticketId: string, commentData: Omit<Comment, 'id' | 'timestamp'>) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        const newComment: Comment = {
           id: Math.random().toString(36).substr(2, 9),
           timestamp: new Date().toISOString(),
           ...commentData
        };
        
        // Notify relevant parties
        if (!commentData.isInternal && user?.id !== t.requester.id) {
           sendSimulatedEmail(t.requester.email, `New comment on ticket ${t.id}`);
        }
        if (t.assignedTo && user?.id !== t.assignedTo.id) {
           sendSimulatedEmail(t.assignedTo.email, `New comment on ticket ${t.id}`);
        }

        return {
          ...t,
          comments: [...t.comments, newComment]
        };
      }
      return t;
    }));
  };

  // --- RBAC Logic ---
  const getVisibleTickets = () => {
     if (!user) return [];
     let visible = tickets;
     
     if (user.role === 'customer') {
        visible = tickets.filter(t => t.requester.id === user.id);
     }
     
     if (filterStatus !== 'All') {
       visible = visible.filter(t => t.status === filterStatus);
     }
     return visible;
  };

  const filteredTickets = getVisibleTickets();
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // --- Render Helpers ---
  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case TicketStatus.OPEN: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case TicketStatus.IN_PROGRESS: return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
      case TicketStatus.RESOLVED: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case TicketStatus.CLOSED: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };
  
  const getPriorityColor = (priority: TicketPriority) => {
     switch (priority) {
        case TicketPriority.CRITICAL: return 'text-red-600 dark:text-red-400 font-bold';
        case TicketPriority.HIGH: return 'text-orange-600 dark:text-orange-400 font-semibold';
        case TicketPriority.MEDIUM: return 'text-blue-600 dark:text-blue-400';
        default: return 'text-gray-500 dark:text-gray-400';
     }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans transition-colors duration-200">
      <NotificationToast notifications={notifications} onDismiss={removeNotification} />
      
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-slate-900 dark:bg-slate-950 text-white transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${!sidebarOpen && 'lg:w-20'}
        flex flex-col
      `}>
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950 dark:bg-black/30">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">i</div>
             {sidebarOpen && <span className="font-bold text-lg tracking-wide">i-Serve</span>}
          </div>
          <button 
            className="ml-auto lg:hidden text-slate-400 hover:text-white"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={view === 'dashboard'} 
            onClick={() => { setView('dashboard'); setMobileMenuOpen(false); }}
            collapsed={!sidebarOpen}
          />
          
          {user.role === 'customer' && (
            <SidebarItem 
              icon={PlusCircle} 
              label="Create Ticket" 
              active={view === 'create'} 
              onClick={() => { setView('create'); setMobileMenuOpen(false); }}
              collapsed={!sidebarOpen}
            />
          )}
          
          <SidebarItem 
            icon={List} 
            label={user.role === 'customer' ? "My Tickets" : "All Tickets"} 
            active={view === 'list' || view === 'detail'} 
            onClick={() => { setView('list'); setMobileMenuOpen(false); }}
            collapsed={!sidebarOpen}
          />

          {user.role === 'admin' && (
             <SidebarItem 
              icon={Settings} 
              label="System Admin" 
              active={view === 'admin'} 
              onClick={() => { setView('admin'); setMobileMenuOpen(false); }}
              collapsed={!sidebarOpen}
            />
          )}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 dark:bg-black/30">
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="w-10 h-10 rounded-full bg-gray-700" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-sm font-medium">
                {user.name.charAt(0)}
              </div>
            )}
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate capitalize">{user.role}</p>
              </div>
            )}
            {sidebarOpen && (
              <button 
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-4 lg:px-8 shadow-sm z-10 transition-colors duration-200">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <button
               onClick={() => setSidebarOpen(!sidebarOpen)}
               className="hidden lg:block p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition"
            >
               <Menu size={20} />
            </button>
            <h1 className="text-xl font-semibold text-gray-800 dark:text-white hidden sm:block">
              {view === 'dashboard' ? 'Overview' : 
               view === 'create' ? 'Raise Request' : 
               view === 'detail' ? 'Ticket Details' : 
               view === 'admin' ? 'Admin Control Panel' : 
               'Ticket Registry'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search tickets..."
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm w-64 transition bg-white dark:bg-slate-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition">
              <Bell size={20} />
              {notifications.length > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-800 animate-pulse"></span>}
            </button>
          </div>
        </header>

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {view === 'dashboard' && <Dashboard tickets={getVisibleTickets()} />}
          
          {view === 'create' && (
            <CreateTicket 
              currentUser={user} 
              onCreate={handleCreateTicket} 
              onCancel={() => setView('dashboard')} 
            />
          )}

          {view === 'admin' && user.role === 'admin' && (
            <AdminPanel users={MOCK_USERS} />
          )}

          {view === 'detail' && selectedTicket && (
             <TicketDetail 
               ticket={selectedTicket}
               currentUser={user}
               users={MOCK_USERS}
               onUpdate={handleTicketUpdate}
               onAddComment={handleAddComment}
               onBack={() => setView('list')}
             />
          )}

          {view === 'list' && (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden animate-fade-in transition-colors duration-200">
              <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white">Ticket History</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track your service requests</p>
                </div>
                <div className="flex items-center gap-2">
                   <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                   <select 
                     className="text-sm border border-gray-300 dark:border-slate-600 rounded-md focus:ring-blue-500 focus:border-blue-500 p-1.5 bg-white dark:bg-slate-700 dark:text-white outline-none"
                     value={filterStatus}
                     onChange={(e) => setFilterStatus(e.target.value)}
                   >
                     <option value="All">All Status</option>
                     {Object.values(TicketStatus).map(s => <option key={s} value={s}>{s}</option>)}
                   </select>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-slate-700/50 text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">
                    <tr>
                      <th className="px-6 py-4">Ticket ID</th>
                      <th className="px-6 py-4">Subject</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Assigned To</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {filteredTickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50 transition-colors group">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-200 flex items-center gap-2">
                          <TicketIcon className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                          {ticket.id}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-200">{ticket.subject}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{ticket.description}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                           <span className="bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">{ticket.category}</span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                           <span className={`${getPriorityColor(ticket.priority)}`}>{ticket.priority}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                            {ticket.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                           {ticket.assignedTo ? (
                             <div className="flex items-center gap-2">
                               <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center text-[10px] font-bold text-blue-600 dark:text-blue-300">
                                 {ticket.assignedTo.name.charAt(0)}
                               </div>
                               <span className="truncate max-w-[100px]">{ticket.assignedTo.name}</span>
                             </div>
                           ) : <span className="text-gray-400 dark:text-gray-500 italic">Unassigned</span>}
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button 
                             onClick={() => handleViewTicket(ticket.id)}
                             className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 px-3 py-1 rounded transition flex items-center gap-1 ml-auto"
                           >
                             Manage <ChevronRight size={14} />
                           </button>
                        </td>
                      </tr>
                    ))}
                    {filteredTickets.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400 flex flex-col items-center justify-center">
                          <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-gray-400 dark:text-gray-500">
                             <Search className="w-6 h-6" />
                          </div>
                          <p className="font-medium">No tickets found</p>
                          <p className="text-sm text-gray-400 dark:text-gray-500">Try adjusting your filters or search criteria.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 flex justify-between items-center">
                 <span className="text-xs text-gray-500 dark:text-gray-400">Showing {filteredTickets.length} tickets</span>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Helper Component for Sidebar
const SidebarItem: React.FC<{ 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  collapsed: boolean 
}> = ({ icon: Icon, label, active, onClick, collapsed }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors
        ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
        ${collapsed && 'justify-center px-0'}
      `}
      title={collapsed ? label : ''}
    >
      <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
};

export default App;

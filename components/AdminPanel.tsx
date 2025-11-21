import React, { useState, useEffect } from 'react';
import { User, SystemLog } from '../types';
import { storageService } from '../services/storage';
import { 
  Users, 
  Shield, 
  Activity, 
  Search, 
  MoreVertical, 
  Server, 
  Database, 
  Bell,
  Lock,
  UserPlus,
  Trash2,
  Download,
  FileText,
  RefreshCw,
  AlertOctagon
} from 'lucide-react';

interface AdminPanelProps {
  users: User[];
  onNotify: (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error') => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, onNotify }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'settings' | 'logs'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);
  
  // Mock System Settings State
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    allowRegistrations: true,
    emailNotifications: true,
    twoFactorAuth: false
  });

  useEffect(() => {
    if (activeTab === 'logs') {
        fetchLogs();
    }
  }, [activeTab]);

  const fetchLogs = async () => {
      setIsLoadingLogs(true);
      try {
          const data = await storageService.getLogs();
          setLogs(data);
      } catch (e) {
          console.error("Failed to fetch logs");
      } finally {
          setIsLoadingLogs(false);
      }
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    onNotify('Setting Updated', `${String(key)} has been ${!settings[key] ? 'enabled' : 'disabled'}`, 'info');
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    switch(role) {
      case 'admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'technician': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const handleBackup = async () => {
    try {
        onNotify('Backup Started', 'Preparing system data...', 'info');
        const data = await storageService.getBackup();
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `iserve_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        onNotify('Backup Complete', 'System data downloaded successfully', 'success');
    } catch (e) {
        onNotify('Backup Failed', 'Could not generate backup', 'error');
    }
  };

  const handlePurgeLogs = async () => {
      if(window.confirm("WARNING: Are you sure you want to delete all audit logs? This action cannot be undone.")) {
          try {
            await storageService.purgeLogs();
            setLogs([]);
            onNotify('Logs Purged', 'Audit history has been cleared', 'success');
          } catch (e) {
            onNotify('Error', 'Failed to purge logs', 'error');
          }
      }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">System Administration</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage users, security, and platform settings</p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
          >
            Users
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
          >
            Settings
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'logs' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{users.length}</h3>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">System Status</p>
            <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">Healthy</h3>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
            <Activity className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Security Level</p>
            <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">High</h3>
          </div>
          <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
            <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </div>

      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search users..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 dark:bg-slate-700 dark:text-white"
                />
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition">
                <UserPlus className="w-4 h-4" /> Add User
             </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-slate-700/50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold">
                <tr>
                   <th className="px-6 py-4">User</th>
                   <th className="px-6 py-4">Role</th>
                   <th className="px-6 py-4">Department</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getRoleBadge(user.role)} capitalize`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{user.department}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
              <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
                <Server className="w-5 h-5 text-blue-600 dark:text-blue-400" /> System Control
              </h3>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-medium text-gray-800 dark:text-white">Maintenance Mode</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">Restrict access to admins only</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('maintenanceMode')}
                      className={`w-11 h-6 flex items-center rounded-full transition-colors ${settings.maintenanceMode ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-600'}`}
                    >
                      <span className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                 </div>
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-medium text-gray-800 dark:text-white">Allow Registrations</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">New users can sign up</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('allowRegistrations')}
                      className={`w-11 h-6 flex items-center rounded-full transition-colors ${settings.allowRegistrations ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-600'}`}
                    >
                      <span className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${settings.allowRegistrations ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                 </div>
              </div>
           </div>

           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
              <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
                <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Security & Notifications
              </h3>
              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-medium text-gray-800 dark:text-white">Email Notifications</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">Send updates via SMTP</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('emailNotifications')}
                      className={`w-11 h-6 flex items-center rounded-full transition-colors ${settings.emailNotifications ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-600'}`}
                    >
                      <span className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                 </div>
                 <div className="flex items-center justify-between">
                    <div>
                       <p className="text-sm font-medium text-gray-800 dark:text-white">Two-Factor Auth</p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">Enforce 2FA for staff</p>
                    </div>
                    <button 
                      onClick={() => toggleSetting('twoFactorAuth')}
                      className={`w-11 h-6 flex items-center rounded-full transition-colors ${settings.twoFactorAuth ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-600'}`}
                    >
                      <span className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${settings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                 </div>
              </div>
           </div>

           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 md:col-span-2">
               <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
                 <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Database Operations
               </h3>
               <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={handleBackup}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                  >
                     <Download className="w-4 h-4" /> Backup Data
                  </button>
                  <button 
                    onClick={() => setActiveTab('logs')}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                  >
                     <FileText className="w-4 h-4" /> View Audit Logs
                  </button>
                  <button 
                    onClick={handlePurgeLogs}
                    className="flex items-center gap-2 px-4 py-2 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/20 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 ml-auto transition"
                  >
                     <Trash2 className="w-4 h-4" /> Purge Old Logs
                  </button>
               </div>
           </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden animate-fade-in">
           <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
               <div>
                   <h3 className="font-bold text-gray-800 dark:text-white">System Audit Logs</h3>
                   <p className="text-sm text-gray-500 dark:text-gray-400">Track user activity and system events</p>
               </div>
               <button 
                 onClick={fetchLogs}
                 className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition"
                 title="Refresh Logs"
               >
                 <RefreshCw className={`w-5 h-5 text-gray-500 ${isLoadingLogs ? 'animate-spin' : ''}`} />
               </button>
           </div>
           
           <div className="overflow-x-auto max-h-[500px]">
               <table className="w-full text-left">
                   <thead className="bg-gray-50 dark:bg-slate-700/50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold sticky top-0">
                       <tr>
                           <th className="px-6 py-3">Timestamp</th>
                           <th className="px-6 py-3">Action</th>
                           <th className="px-6 py-3">Performed By</th>
                           <th className="px-6 py-3">Details</th>
                       </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                       {logs.map(log => (
                           <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
                               <td className="px-6 py-3 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                   {new Date(log.timestamp).toLocaleString()}
                               </td>
                               <td className="px-6 py-3">
                                   <span className={`
                                       text-xs font-medium px-2 py-0.5 rounded
                                       ${log.type === 'info' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 
                                         log.type === 'warning' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' : 
                                         'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300'}
                                   `}>
                                       {log.action}
                                   </span>
                               </td>
                               <td className="px-6 py-3 text-sm text-gray-800 dark:text-gray-200">
                                   {log.performedBy}
                               </td>
                               <td className="px-6 py-3 text-sm text-gray-600 dark:text-gray-400">
                                   {log.details}
                               </td>
                           </tr>
                       ))}
                       {logs.length === 0 && (
                           <tr>
                               <td colSpan={4} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                   <AlertOctagon className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                   No logs found
                               </td>
                           </tr>
                       )}
                   </tbody>
               </table>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
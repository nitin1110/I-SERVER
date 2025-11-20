import React from 'react';
import { Ticket, TicketStatus, TicketPriority } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, CheckCircle, Clock, Activity } from 'lucide-react';

interface DashboardProps {
  tickets: Ticket[];
}

const Dashboard: React.FC<DashboardProps> = ({ tickets }) => {
  
  const openTickets = tickets.filter(t => t.status === TicketStatus.OPEN).length;
  const inProgressTickets = tickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length;
  const resolvedTickets = tickets.filter(t => t.status === TicketStatus.RESOLVED || t.status === TicketStatus.CLOSED).length;
  const criticalTickets = tickets.filter(t => t.priority === TicketPriority.CRITICAL && t.status !== TicketStatus.CLOSED).length;

  const statusData = [
    { name: 'Open', value: openTickets, color: '#3b82f6' },
    { name: 'In Progress', value: inProgressTickets, color: '#f59e0b' },
    { name: 'Resolved', value: resolvedTickets, color: '#10b981' },
  ];

  // Prevent empty chart issues
  const safeStatusData = statusData.filter(d => d.value > 0).length > 0 ? statusData : [{name: 'No Data', value: 1, color: '#e5e7eb'}];

  const priorityData = [
    { name: 'Low', count: tickets.filter(t => t.priority === TicketPriority.LOW).length },
    { name: 'Medium', count: tickets.filter(t => t.priority === TicketPriority.MEDIUM).length },
    { name: 'High', count: tickets.filter(t => t.priority === TicketPriority.HIGH).length },
    { name: 'Critical', count: tickets.filter(t => t.priority === TicketPriority.CRITICAL).length },
  ];

  const StatCard = ({ title, value, icon: Icon, color, bg, darkBg }: { title: string, value: number | string, icon: any, color: string, bg: string, darkBg: string }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center justify-between transition hover:shadow-md">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${bg} dark:bg-opacity-20`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Open Tickets" value={openTickets} icon={AlertCircle} color="text-blue-600 dark:text-blue-400" bg="bg-blue-50" darkBg="dark:bg-blue-900" />
        <StatCard title="In Progress" value={inProgressTickets} icon={Activity} color="text-amber-600 dark:text-amber-400" bg="bg-amber-50" darkBg="dark:bg-amber-900" />
        <StatCard title="Resolved" value={resolvedTickets} icon={CheckCircle} color="text-emerald-600 dark:text-emerald-400" bg="bg-emerald-50" darkBg="dark:bg-emerald-900" />
        <StatCard title="Critical Issues" value={criticalTickets} icon={Clock} color="text-red-600 dark:text-red-400" bg="bg-red-50" darkBg="dark:bg-red-900" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Tickets by Priority */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Workload by Priority</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-slate-700" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }} 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: '#1f2937' }} 
                />
                <Bar dataKey="count" fill="#1e3a8a" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Status Distribution */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">Status Distribution</h3>
          <div className="h-72 w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={safeStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {safeStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: '#1f2937' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#9ca3af' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
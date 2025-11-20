import React, { useState } from 'react';
import { Ticket, TicketStatus, TicketPriority, User, Comment, TicketCategory } from '../types';
import { Clock, User as UserIcon, Send, Shield, Lock, Save, ArrowLeft } from 'lucide-react';

interface TicketDetailProps {
  ticket: Ticket;
  currentUser: User;
  users: User[]; // List of all users for assignment
  onUpdate: (ticketId: string, updates: Partial<Ticket>) => void;
  onAddComment: (ticketId: string, comment: Omit<Comment, 'id' | 'timestamp'>) => void;
  onBack: () => void;
}

const TicketDetail: React.FC<TicketDetailProps> = ({ ticket, currentUser, users, onUpdate, onAddComment, onBack }) => {
  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);
  const [assignedTo, setAssignedTo] = useState(ticket.assignedTo?.id || '');

  const canEdit = currentUser.role === 'admin' || currentUser.role === 'technician';
  const canAssign = currentUser.role === 'admin' || (currentUser.role === 'technician' && ticket.assignedTo?.id === currentUser.id);

  const handleSave = () => {
    const updates: Partial<Ticket> = {};
    if (status !== ticket.status) updates.status = status;
    if (priority !== ticket.priority) updates.priority = priority;
    if (assignedTo !== (ticket.assignedTo?.id || '')) {
      const newAssignee = users.find(u => u.id === assignedTo);
      if (newAssignee) updates.assignedTo = newAssignee;
    }
    onUpdate(ticket.id, updates);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    onAddComment(ticket.id, {
      author: currentUser,
      content: newComment,
      isInternal
    });
    setNewComment('');
  };

  // Filter available technicians for assignment
  const technicians = users.filter(u => u.role === 'technician' || u.role === 'admin');

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <button onClick={onBack} className="flex items-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Tickets
      </button>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden flex flex-col lg:flex-row transition-colors duration-200">
        {/* Left Column: Details */}
        <div className="lg:w-2/3 p-8 border-r border-gray-100 dark:border-slate-700">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono text-gray-500 dark:text-gray-400">{ticket.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                  ${ticket.status === TicketStatus.OPEN ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 
                    ticket.status === TicketStatus.IN_PROGRESS ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' :
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                  {ticket.status}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{ticket.subject}</h1>
            </div>
            <div className="text-right text-sm text-gray-500 dark:text-gray-400">
              <p className="flex items-center gap-1 justify-end"><Clock className="w-4 h-4" /> {new Date(ticket.createdAt).toLocaleDateString()}</p>
              <p>{new Date(ticket.createdAt).toLocaleTimeString()}</p>
            </div>
          </div>

          <div className="prose max-w-none text-gray-700 dark:text-gray-300 mb-8">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-2">Description</h3>
            <p className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-lg border border-gray-200 dark:border-slate-600">{ticket.description}</p>
          </div>

          <div className="border-t border-gray-100 dark:border-slate-700 pt-6">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">Activity & Comments</h3>
            
            <div className="space-y-6 mb-6 max-h-96 overflow-y-auto pr-2">
              {ticket.comments.length === 0 && <p className="text-gray-400 dark:text-gray-500 italic text-sm">No comments yet.</p>}
              
              {ticket.comments.map((comment) => {
                // Hide internal notes from customers
                if (comment.isInternal && currentUser.role === 'customer') return null;

                return (
                  <div key={comment.id} className={`flex gap-4 ${comment.isInternal ? 'bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-100 dark:border-yellow-900/30' : ''}`}>
                    <div className="flex-shrink-0">
                       {comment.author.avatarUrl ? (
                         <img src={comment.author.avatarUrl} alt="" className="w-8 h-8 rounded-full" />
                       ) : (
                         <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 text-xs font-bold">
                            {comment.author.name.charAt(0)}
                         </div>
                       )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-gray-900 dark:text-gray-200">{comment.author.name}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(comment.timestamp).toLocaleString()}</span>
                        {comment.isInternal && <span className="text-xs bg-yellow-200 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200 px-1.5 rounded flex items-center gap-1"><Lock className="w-3 h-3" /> Internal Note</span>}
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{comment.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleCommentSubmit} className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-xl border border-gray-200 dark:border-slate-600">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Type your reply here..."
                className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[80px] resize-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
              <div className="flex items-center justify-between mt-3">
                 {canEdit ? (
                   <label className="flex items-center text-sm text-gray-600 dark:text-gray-400 cursor-pointer select-none">
                     <input 
                       type="checkbox" 
                       checked={isInternal} 
                       onChange={(e) => setIsInternal(e.target.checked)}
                       className="mr-2 rounded text-blue-600 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600" 
                     />
                     <Lock className="w-3 h-3 mr-1" /> Internal Note
                   </label>
                 ) : <div></div>}
                 <button 
                   type="submit"
                   disabled={!newComment.trim()}
                   className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
                 >
                   <Send className="w-4 h-4" /> Post Reply
                 </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Properties */}
        <div className="lg:w-1/3 bg-gray-50 dark:bg-slate-700/30 p-8 border-l border-gray-100 dark:border-slate-700">
          <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Ticket Properties
          </h3>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Status</label>
              {canEdit ? (
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TicketStatus)}
                  className="w-full p-2.5 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
                >
                  {Object.values(TicketStatus).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              ) : (
                <div className="p-2.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm text-gray-700 dark:text-gray-300">{ticket.status}</div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Priority</label>
              {canEdit ? (
                <select 
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TicketPriority)}
                  className="w-full p-2.5 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
                >
                  {Object.values(TicketPriority).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              ) : (
                <div className={`p-2.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm font-medium
                  ${ticket.priority === TicketPriority.CRITICAL ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-300'}`}>
                  {ticket.priority}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Category</label>
              <div className="p-2.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm text-gray-700 dark:text-gray-300">{ticket.category}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Assigned To</label>
              {canAssign ? (
                 <select 
                   value={assignedTo}
                   onChange={(e) => setAssignedTo(e.target.value)}
                   className="w-full p-2.5 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
                 >
                   <option value="">Unassigned</option>
                   {technicians.map(tech => (
                     <option key={tech.id} value={tech.id}>{tech.name}</option>
                   ))}
                 </select>
              ) : (
                 <div className="flex items-center gap-2 p-2.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg">
                    {ticket.assignedTo ? (
                      <>
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs text-blue-700 dark:text-blue-300 font-bold">
                          {ticket.assignedTo.name.charAt(0)}
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{ticket.assignedTo.name}</span>
                      </>
                    ) : <span className="text-sm text-gray-400 dark:text-gray-500">Unassigned</span>}
                 </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Requester</label>
              <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg">
                 <div className="w-8 h-8 bg-slate-100 dark:bg-slate-600 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300">
                    <UserIcon className="w-4 h-4" />
                 </div>
                 <div>
                   <p className="text-sm font-medium text-gray-900 dark:text-white">{ticket.requester.name}</p>
                   <p className="text-xs text-gray-500 dark:text-gray-400">{ticket.requester.department}</p>
                 </div>
              </div>
            </div>

            {canEdit && (
              <button 
                onClick={handleSave}
                className="w-full bg-ms-primary text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition shadow-lg flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> Update Ticket
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
import React, { useState } from 'react';
import { TicketCategory, TicketPriority, User } from '../types';
import { triageTicket } from '../services/geminiService';
import { Sparkles, Loader2, AlertTriangle } from 'lucide-react';

interface CreateTicketProps {
  currentUser: User;
  onCreate: (data: any) => void;
  onCancel: () => void;
}

const CreateTicket: React.FC<CreateTicketProps> = ({ currentUser, onCreate, onCancel }) => {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TicketCategory>(TicketCategory.IT_SUPPORT);
  const [priority, setPriority] = useState<TicketPriority>(TicketPriority.LOW);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{reasoning: string, solution: string} | null>(null);

  const handleAIAutoFill = async () => {
    if (!subject || !description) return;
    
    setIsAnalyzing(true);
    setAiSuggestion(null);
    
    const result = await triageTicket(subject, description);
    
    if (result) {
      setCategory(result.category);
      setPriority(result.priority);
      setAiSuggestion({
        reasoning: result.reasoning,
        solution: result.suggestedSolution
      });
    }
    
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      subject,
      description,
      category,
      priority,
      status: 'Open',
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden animate-slide-up transition-colors duration-200">
      <div className="bg-gray-50 dark:bg-slate-700/50 px-8 py-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Raise New Ticket</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Describe your issue clearly for faster resolution.</p>
        </div>
        {process.env.API_KEY && (
          <button
            type="button"
            onClick={handleAIAutoFill}
            disabled={isAnalyzing || !subject || !description}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${isAnalyzing ? 'bg-indigo-100 text-indigo-400 dark:bg-indigo-900/50' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'}
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isAnalyzing ? 'Analyzing...' : 'AI Smart Triage'}
          </button>
        )}
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Brief summary of the issue"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea
              required
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              placeholder="Please provide detailed information..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {Object.values(TicketCategory).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {Object.values(TicketPriority).map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* File Attachment Mock */}
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Attachments (Optional)</label>
             <div className="border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-slate-700 transition cursor-pointer">
                <p className="text-gray-500 dark:text-gray-400 text-sm">Drag and drop files here, or click to browse</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Max size 5MB (JPG, PNG, PDF)</p>
             </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
            >
              Submit Ticket
            </button>
          </div>
        </form>

        <div className="lg:col-span-1 space-y-6">
           {/* Sidebar Info */}
           <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-900/50">
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Requester Details</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700 dark:text-gray-300"><span className="text-blue-600 dark:text-blue-400">Name:</span> {currentUser.name}</p>
                <p className="text-gray-700 dark:text-gray-300"><span className="text-blue-600 dark:text-blue-400">Email:</span> {currentUser.email}</p>
                <p className="text-gray-700 dark:text-gray-300"><span className="text-blue-600 dark:text-blue-400">Dept:</span> {currentUser.department}</p>
              </div>
           </div>

           {aiSuggestion && (
             <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-6 border border-indigo-100 dark:border-indigo-900/50 animate-fade-in">
               <div className="flex items-center gap-2 mb-3">
                 <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                 <h3 className="font-bold text-indigo-900 dark:text-indigo-300">AI Analysis</h3>
               </div>
               <div className="space-y-4 text-sm text-indigo-900 dark:text-indigo-200">
                 <div>
                   <p className="font-semibold text-indigo-700 dark:text-indigo-300">Reasoning:</p>
                   <p className="mt-1 opacity-90 leading-relaxed">{aiSuggestion.reasoning}</p>
                 </div>
                 {aiSuggestion.solution && (
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-indigo-100 dark:border-indigo-900/50">
                        <p className="font-semibold text-indigo-700 dark:text-indigo-300 mb-1">Suggested Self-Help:</p>
                        <p className="text-gray-600 dark:text-gray-300 italic">{aiSuggestion.solution}</p>
                    </div>
                 )}
               </div>
             </div>
           )}

           <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-6 border border-amber-100 dark:border-amber-900/50">
              <div className="flex gap-3">
                 <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                 <div className="text-sm text-amber-800 dark:text-amber-200">
                    <p className="font-semibold mb-1">Before you submit</p>
                    <p>Check our <a href="#" className="underline hover:text-amber-900 dark:hover:text-amber-100">Knowledge Base</a>. Many common issues like password resets can be resolved instantly.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTicket;
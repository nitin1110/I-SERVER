import React, { useEffect } from 'react';
import { Notification } from '../types';
import { CheckCircle, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

interface NotificationToastProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

const NotificationToast: React.FC<NotificationToastProps> = ({ notifications, onDismiss }) => {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      default: return <Info className="w-5 h-5 text-blue-500 dark:text-blue-400" />;
    }
  };

  const getBgColor = (type: string) => {
     switch (type) {
        case 'success': return 'bg-green-50 border-green-100 dark:bg-green-900/80 dark:border-green-800';
        case 'error': return 'bg-red-50 border-red-100 dark:bg-red-900/80 dark:border-red-800';
        case 'warning': return 'bg-amber-50 border-amber-100 dark:bg-amber-900/80 dark:border-amber-800';
        default: return 'bg-white border-gray-100 dark:bg-slate-800 dark:border-slate-700';
     }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {notifications.map((notification) => (
        <div 
          key={notification.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-lg shadow-lg border animate-slide-in ${getBgColor(notification.type)} transition-colors duration-200`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {getIcon(notification.type)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{notification.message}</p>
          </div>
          <button 
            onClick={() => onDismiss(notification.id)}
            className="flex-shrink-0 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationToast;
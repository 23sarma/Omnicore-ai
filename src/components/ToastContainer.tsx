import React from 'react';
import { useToast } from '../contexts/ToastContext';
import { InformationCircleIcon, CheckCircleIcon, XCircleIcon } from './icons/ToastIcons';

const icons = {
  info: <InformationCircleIcon className="w-6 h-6" />,
  success: <CheckCircleIcon className="w-6 h-6" />,
  error: <XCircleIcon className="w-6 h-6" />,
};

const toastStyles = {
    info: 'bg-cyan-900/80 border-cyan-500 text-cyan-200',
    success: 'bg-green-900/80 border-green-500 text-green-200',
    error: 'bg-red-900/80 border-red-500 text-red-200',
};

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
      <div className="flex flex-col items-center gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`
                w-full flex items-center gap-4 p-4 rounded-lg border backdrop-blur-md shadow-lg shadow-black/30
                animate-toast-in
                ${toastStyles[toast.type]}
            `}
          >
            <div>{icons[toast.type]}</div>
            <p className="flex-grow text-sm">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Dismiss notification"
            >
                <XCircleIcon className="w-5 h-5 opacity-70" />
            </button>
          </div>
        ))}
      </div>
       <style>{`
          @keyframes toast-in {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-toast-in {
            animation: toast-in 0.3s ease-out forwards;
          }
        `}</style>
    </div>
  );
};

export default ToastContainer;

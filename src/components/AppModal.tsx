import { motion, AnimatePresence } from 'framer-motion';
import { X, Minimize2, Maximize2 } from 'lucide-react';
import { ReactNode } from 'react';

interface AppModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}

const AppModal = ({ isOpen, onClose, title, icon, children }: AppModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl max-h-[85dvh] z-50 flex flex-col"
          >
            {/* Window Header */}
            <div className="glass-strong rounded-t-3xl md:rounded-t-2xl px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                {icon && <div className="text-champagne-500">{icon}</div>}
                <h2 className="font-semibold text-lg">{title}</h2>
              </div>
              
              {/* Window Controls */}
              <div className="flex items-center gap-2">
                <button
                  className="hidden md:flex w-8 h-8 rounded-lg hover:bg-white/10 items-center justify-center transition-colors"
                  aria-label="Minimize"
                >
                  <Minimize2 size={16} className="text-white/70" />
                </button>
                <button
                  className="hidden md:flex w-8 h-8 rounded-lg hover:bg-white/10 items-center justify-center transition-colors"
                  aria-label="Maximize"
                >
                  <Maximize2 size={16} className="text-white/70" />
                </button>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                  aria-label="Close"
                >
                  <X size={18} className="text-white/70 group-hover:text-red-400" />
                </button>
              </div>
            </div>

            {/* Window Content */}
            <div className="glass-strong rounded-b-3xl md:rounded-b-2xl flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto p-6">
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AppModal;

import { motion } from 'framer-motion';
import { 
  Calendar,
  BarChart3,
  Image,
  FileText,
  Trash2,
  Gift
} from 'lucide-react';

interface AppGridProps {
  onOpenApp: (appId: string) => void;
  trashCount: number;
}

const AppGrid = ({ onOpenApp, trashCount }: AppGridProps) => {
  const apps = [
    {
      id: 'milestones',
      name: 'Milestones',
      icon: Calendar,
      gradient: 'from-blue-500 to-cyan-500',
      extension: '.app'
    },
    {
      id: 'analytics',
      name: 'Grad Analytics',
      icon: BarChart3,
      gradient: 'from-green-500 to-emerald-500',
      extension: '.exe'
    },
    {
      id: 'memories',
      name: 'Memories',
      icon: Image,
      gradient: 'from-rose-500 to-pink-500',
      extension: '.gallery'
    },
    {
      id: 'letter',
      name: 'For Rashmi',
      icon: FileText,
      gradient: 'from-champagne-500 to-yellow-500',
      extension: '.txt'
    },
    {
      id: 'trash',
      name: 'Exam Stress',
      icon: Trash2,
      gradient: 'from-red-500 to-orange-500',
      extension: '',
      badgeCount: trashCount
    },
    {
      id: 'gift',
      name: 'Grad Gift',
      icon: Gift,
      gradient: 'from-purple-500 to-pink-500',
      extension: '.apk'
    },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-strong rounded-3xl p-6"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {apps.map((app, index) => (
          <motion.button
            key={app.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.3 + index * 0.1,
              type: 'spring',
              stiffness: 200,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onOpenApp(app.id)}
            className="relative flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors group"
          >
            {/* App Icon */}
            <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${app.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
              <app.icon size={28} className="text-white" />
              
              {/* Notification Badge */}
              {app.badgeCount !== undefined && app.badgeCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
                  {app.badgeCount}
                </div>
              )}
            </div>
            
            {/* App Name */}
            <div className="text-center">
              <div className="text-sm font-semibold text-white/90 mb-0.5">
                {app.name}
              </div>
              <div className="text-xs text-white/50 font-mono">
                {app.extension}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default AppGrid;

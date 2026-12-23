import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, FileArchive, FileText, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { rashmiData } from '../../config/rashmiData';

const TrashApp = ({ onEmpty }: { onEmpty?: () => void }) => {
  const [items, setItems] = useState(rashmiData.recycleItems);
  const [isEmptying, setIsEmptying] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);

  const getFileIcon = (type: string) => {
    if (type.includes('Archive')) return FileArchive;
    if (type.includes('Document')) return FileText;
    return AlertCircle;
  };

  const handleEmptyTrash = () => {
    setIsEmptying(true);

    // Animate items disappearing
    setTimeout(() => {
      setItems([]);
      setIsEmpty(true);
      setIsEmptying(false);
      
      // Call parent callback to clear badge
      if (onEmpty) {
        onEmpty();
      }

      // Confetti celebration
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FBBF24', '#FB7185', '#F472B6', '#10B981']
      });
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <Trash2 size={48} className="text-red-400 mx-auto mb-4" />
        <h3 className="text-3xl font-display font-bold mb-2">Exam Stress Recycle Bin</h3>
        <p className="text-white/70">
          {isEmpty 
            ? "All stress cleared! Ready for new adventures 🎉"
            : "Time to let go of the past and celebrate the present"
          }
        </p>
      </div>

      {!isEmpty ? (
        <>
          {/* Items List */}
          <div className="space-y-3 mb-8">
            <AnimatePresence>
              {items.map((item, index) => {
                const Icon = getFileIcon(item.type);
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 1, x: 0 }}
                    exit={{ 
                      opacity: 0, 
                      x: -100,
                      transition: { delay: index * 0.1 }
                    }}
                    className="glass rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-red-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{item.name}</div>
                      <div className="text-xs text-white/60">{item.type} • {item.size}</div>
                    </div>
                    <motion.div
                      animate={isEmptying ? {
                        rotate: [0, 10, -10, 10, -10, 0],
                      } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-2xl"
                    >
                      🗑️
                    </motion.div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="glass rounded-xl p-4 mb-8 flex items-center justify-between">
            <div>
              <div className="font-semibold">Total Items</div>
              <div className="text-sm text-white/60">{items.length} files</div>
            </div>
            <div className="text-right">
              <div className="font-semibold">Total Size</div>
              <div className="text-sm text-white/60">549 MB</div>
            </div>
          </div>

          {/* Empty Trash Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleEmptyTrash}
            disabled={isEmptying}
            className="w-full glass-strong rounded-xl py-4 flex items-center justify-center gap-3 hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Trash2 size={20} className="text-red-400" />
            <span className="font-semibold">
              {isEmptying ? 'Emptying Trash...' : 'Empty Trash'}
            </span>
          </motion.button>
        </>
      ) : (
        // Empty State
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass rounded-2xl p-12 text-center"
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-7xl mb-6"
          >
            🎉
          </motion.div>
          <h4 className="text-2xl font-display font-bold mb-3">
            Stress Cleared!
          </h4>
          <p className="text-white/70 mb-6">
            All the exam stress, late-night panic, and assignment anxiety are gone.
            <br />
            Now it's time to celebrate your incredible achievement!
          </p>
          <div className="glass rounded-xl p-6 bg-gradient-to-br from-green-500/10 to-champagne-500/10">
            <div className="text-xl font-semibold mb-2">
              🎓 Celebrating Today & Conquering Final Year!
            </div>
            <div className="text-sm text-white/70">
              You've come so far, and the best is yet to come
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TrashApp;

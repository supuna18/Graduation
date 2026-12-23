import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Wifi, Battery } from 'lucide-react';
import confetti from 'canvas-confetti';



interface LockScreenProps {
  onUnlock: () => void;
}

const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = () => {
    // Web Audio API chime
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);

    // Confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FBBF24', '#FB7185', '#F472B6', '#F59E0B']
    });

    setTimeout(() => {
      onUnlock();
    }, 300);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 pb-8"
      style={{
        background: 'linear-gradient(135deg, rgba(9, 13, 22, 0.98) 0%, rgba(30, 27, 75, 0.98) 100%)',
        width: '100vw',
        height: '100vh',
      }}
    >
      {/* Background Wallpaper with Heavy Overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/photos/sunlit.png"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'blur(10px) brightness(0.3)',
          }}
          onError={(e) => {
            console.log('Wallpaper failed to load from:', e.currentTarget.src);
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Dark overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(9, 13, 22, 0.9) 0%, rgba(30, 27, 75, 0.9) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-between"
        style={{
          maxWidth: '100%',
        }}
      >
      {/* Status Bar */}
      <div className="w-full max-w-md flex items-center justify-between text-xs font-mono">
        <span className="text-white/90">{formatTime(currentTime)}</span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Wifi size={14} className="text-white/90" />
            <span className="text-white/70">IMBS-5G</span>
          </div>
          <div className="flex items-center gap-1">
            <Battery size={14} className="text-white/90" />
            <span className="text-white/70">100% ❤️</span>
          </div>
        </div>
      </div>

      {/* Clock */}
      <div className="flex flex-col items-center gap-4 mt-20">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="font-mono text-7xl md:text-8xl font-bold tracking-tight"
        >
          {formatTime(currentTime)}
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-white/70"
        >
          {formatDate(currentTime)}
        </motion.div>
      </div>

      {/* Notification Card */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md glass rounded-2xl p-4 shadow-2xl"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-champagne-500 to-rose-400 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">🎓</span>
          </div>
          <div className="flex-1">
            <div className="font-semibold text-sm mb-1">IMBS Achievement Unlocked</div>
            <div className="text-xs text-white/70">
              Congratulations, Rashmi Lakshitha! 🎓
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fingerprint Scanner */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col items-center gap-4 mb-8"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleUnlock}
          className="relative w-20 h-20 rounded-full flex items-center justify-center cursor-pointer group"
        >
          {/* Pulsing glow effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.2, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 rounded-full bg-champagne-500/30 blur-xl"
          />
          
          {/* Button background */}
          <div className="relative w-full h-full rounded-full glass-strong flex items-center justify-center border-2 border-champagne-500/50">
            <Fingerprint 
              size={36} 
              className="text-champagne-500 group-hover:text-champagne-400 transition-colors" 
            />
          </div>
        </motion.button>
        
        <span className="text-sm text-white/60">Tap to unlock</span>
      </motion.div>

      {/* Android Navigation Gesture Bar */}
      <div className="w-32 h-1 bg-white/20 rounded-full" />
      </div>
    </motion.div>
  );
};

export default LockScreen;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Battery, 
  MapPin, 
  Calendar,
  Music2,
  Play,
  Pause,
  Lock
} from 'lucide-react';
import AppGrid from './AppGrid';
import { rashmiData } from '../config/rashmiData';

interface HomeScreenProps {
  onLock: () => void;
  onOpenApp: (appId: string) => void;
  trashCount: number;
}

const HomeScreen = ({ onLock, onOpenApp, trashCount }: HomeScreenProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(() => {
    if (rashmiData.music.enabled) {
      const audioElement = new Audio(rashmiData.music.src);
      audioElement.loop = true;
      audioElement.volume = 0.3;
      return audioElement;
    }
    return null;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [audio]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  const handleToggleMusic = () => {
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {
        // Handle autoplay restrictions gracefully
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  return (
    <div 
      className="fixed inset-0 overflow-y-auto"
      style={{
        background: 'linear-gradient(135deg, #090D16 0%, #1E1B4B 100%)',
      }}
    >
      {/* Ambient aurora blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-champagne-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 min-h-screen p-4 md:p-6 pb-24"
        style={{
          minHeight: '100vh',
          transform: 'scale(1)',
          transformOrigin: 'center center',
        }}
      >
        {/* Status Bar */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-2xl px-4 py-2 mb-6 flex items-center justify-between text-xs font-mono"
        >
          <div className="flex items-center gap-3">
            <span className="font-semibold text-champagne-500">RashmiOS v1.0</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/90">{formatTime(currentTime)}</span>
            <Wifi size={14} className="text-white/70" />
            <Battery size={14} className="text-white/70" />
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Widgets */}
          <div className="lg:col-span-1 space-y-4">
            {/* Clock & Greeting Widget */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-strong rounded-3xl p-6"
            >
              <div className="text-6xl font-bold font-mono mb-2">
                {formatTime(currentTime)}
              </div>
              <div className="text-sm text-white/60 mb-4">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="text-xl font-semibold mb-1">
                Happy IMBS Graduation! 🎓
              </div>
              <div className="text-sm text-white/70">
                {rashmiData.name}
              </div>
              
              {/* Weather-style forecast */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
                <MapPin size={18} className="text-champagne-500" />
                <div>
                  <div className="text-sm font-semibold">24°C • Bright Future Ahead</div>
                  <div className="text-xs text-white/60">Excellent conditions for success</div>
                </div>
              </div>
            </motion.div>

            {/* Music Player */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-strong rounded-3xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Music2 size={20} className="text-champagne-500" />
                <span className="font-semibold">Now Playing</span>
              </div>
              
              {rashmiData.music.enabled ? (
                <>
                  <div className="mb-4">
                    <div className="font-semibold text-sm mb-1">
                      {rashmiData.music.title}
                    </div>
                    <div className="text-xs text-white/60">
                      {rashmiData.music.artist}
                    </div>
                  </div>

                  {/* Equalizer bars */}
                  <div className="flex items-end gap-1 h-12 mb-4">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={isPlaying ? {
                          height: ['20%', `${Math.random() * 80 + 20}%`, '20%'],
                        } : {
                          height: '20%'
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: i * 0.05,
                        }}
                        className="flex-1 bg-gradient-to-t from-champagne-500 to-rose-400 rounded-full"
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleToggleMusic}
                    className="w-full glass rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <Pause size={18} />
                        <span className="text-sm">Pause</span>
                      </>
                    ) : (
                      <>
                        <Play size={18} />
                        <span className="text-sm">Play</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <div className="text-sm text-white/60 text-center py-4">
                  Add song.mp3 to /public/music/ to enable music
                </div>
              )}
            </motion.div>

            {/* Mini Quote Widget */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-strong rounded-3xl p-6"
            >
              <Calendar size={20} className="text-rose-400 mb-3" />
              <div className="text-sm italic text-white/80 mb-2">
                "The future belongs to those who believe in the beauty of their dreams."
              </div>
              <div className="text-xs text-white/50">
                — Eleanor Roosevelt
              </div>
            </motion.div>
          </div>

          {/* Right Column - App Grid */}
          <div className="lg:col-span-2">
            <AppGrid onOpenApp={onOpenApp} trashCount={trashCount} />
          </div>
        </div>
      </div>

      {/* Bottom Dock */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="fixed bottom-4 left-4 right-4 z-20"
      >
        <div className="max-w-md mx-auto glass-strong rounded-3xl px-6 py-4 flex items-center justify-around">
          <button
            onClick={() => onOpenApp('memories')}
            className="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-400 flex items-center justify-center text-2xl">
              🖼️
            </div>
          </button>
          <button
            onClick={() => onOpenApp('letter')}
            className="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-champagne-500 to-champagne-600 flex items-center justify-center text-2xl">
              💌
            </div>
          </button>
          <button
            onClick={() => onOpenApp('gift')}
            className="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
              🎁
            </div>
          </button>
          <button
            onClick={onLock}
            className="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
          >
            <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center">
              <Lock size={20} className="text-white/70" />
            </div>
          </button>
        </div>
        
        {/* Android gesture bar */}
        <div className="w-32 h-1 bg-white/20 rounded-full mx-auto mt-3" />
      </motion.div>
    </div>
  );
};

export default HomeScreen;

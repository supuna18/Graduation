import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, MapPin, TrendingUp, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ParcelScreenProps {
  onUnbox: () => void;
}

const ParcelScreen = ({ onUnbox }: ParcelScreenProps) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isUnboxed, setIsUnboxed] = useState(false);

  const handleUnbox = () => {
    setIsOpening(true);

    // Web Audio API chime - higher pitch for excitement
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Play two notes for a pleasant chime
    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.4);

    // Second note
    setTimeout(() => {
      const osc2 = audioContext.createOscillator();
      const gain2 = audioContext.createGain();
      osc2.connect(gain2);
      gain2.connect(audioContext.destination);
      osc2.frequency.value = 1200;
      osc2.type = 'sine';
      gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      osc2.start(audioContext.currentTime);
      osc2.stop(audioContext.currentTime + 0.5);
    }, 150);

    // Multiple confetti bursts
    const duration = 2000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        setIsUnboxed(true);
        setTimeout(() => {
          onUnbox();
        }, 800);
        return;
      }

      confetti({
        particleCount: 3,
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        origin: { x: randomInRange(0.3, 0.7), y: 0.5 },
        colors: ['#FBBF24', '#FB7185', '#F472B6', '#8B5CF6', '#F59E0B', '#10B981']
      });
    }, 30);
  };

  return (
    <AnimatePresence>
      {!isUnboxed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6"
          style={{
            background: 'linear-gradient(135deg, #090D16 0%, #1E1B4B 100%)',
          }}
        >
          {/* Ambient background effect */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-champagne-500 rounded-full blur-3xl"
            />
          </div>

          <div className="relative z-10 max-w-md w-full">
            {/* Title */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 glass-strong rounded-full px-6 py-3 mb-4">
                <Package size={20} className="text-champagne-500" />
                <span className="text-sm font-semibold">Premium Delivery Service</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
                Special Graduation Shipment
              </h1>
              <p className="text-white/60 text-sm">
                Your exclusive package has arrived
              </p>
            </motion.div>

            {/* Parcel Box */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isOpening ? {
                scale: [1, 1.1, 0.9],
                rotateX: [0, -15, 0],
              } : {
                scale: 1,
                opacity: 1,
                y: [0, -15, 0],
              }}
              transition={isOpening ? {
                duration: 0.8,
              } : {
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="relative mb-8 perspective-1000"
            >
              {/* Glow effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-br from-champagne-500 to-rose-400 rounded-3xl blur-2xl"
              />

              {/* Parcel Box */}
              <div className="relative glass-strong rounded-3xl p-8 border-2 border-champagne-500/30">
                {/* Box Lid (animates on opening) */}
                <AnimatePresence>
                  {isOpening && (
                    <motion.div
                      initial={{ rotateX: 0, originY: 0 }}
                      animate={{ rotateX: -120, y: -50, opacity: 0 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="absolute inset-0 glass-strong rounded-t-3xl border-t-2 border-x-2 border-champagne-500/30 z-20"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="h-full w-full bg-gradient-to-b from-champagne-500/5 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Sparkles animation when opening */}
                {isOpening && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, x: 0, y: 0 }}
                        animate={{
                          scale: [0, 1, 0],
                          x: [0, (i % 2 === 0 ? 1 : -1) * 50],
                          y: [0, -50 - i * 10],
                          opacity: [0, 1, 0],
                        }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                      >
                        <Sparkles size={20} className="text-champagne-500" />
                      </motion.div>
                    ))}
                  </>
                )}

                {/* Shipping Label */}
                <div className="glass rounded-2xl p-6 mb-6 border border-white/10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xs text-champagne-500 font-mono font-semibold mb-1">
                        TRACKING ID
                      </div>
                      <div className="text-sm font-mono font-bold">
                        IMBS-GRAD-2026
                      </div>
                    </div>
                    <div className="w-16 h-16 glass rounded-xl flex items-center justify-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-champagne-500 to-rose-400 rounded-lg flex items-center justify-center">
                        <Package size={24} className="text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="text-xs text-white/50 mb-1">RECIPIENT</div>
                      <div className="font-semibold">Rashmi Lakshitha</div>
                    </div>

                    <div>
                      <div className="text-xs text-white/50 mb-1 flex items-center gap-1">
                        <MapPin size={12} />
                        ROUTE
                      </div>
                      <div className="text-sm font-mono">
                        Kegalle Balika ➔ SLIIT ➔ IMBS
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-green-400" />
                        <span className="text-sm font-semibold text-green-400">
                          Ready for Delivery 📦
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Premium Badge */}
                <div className="flex items-center justify-center gap-2 text-xs text-white/50">
                  <div className="w-2 h-2 rounded-full bg-champagne-500 animate-pulse" />
                  <span className="font-mono">PREMIUM GRADUATION PACKAGE</span>
                  <div className="w-2 h-2 rounded-full bg-champagne-500 animate-pulse" />
                </div>
              </div>
            </motion.div>

            {/* Unbox Button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUnbox}
                disabled={isOpening}
                className="relative group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* Button glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.3, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-champagne-500 to-rose-400 rounded-2xl blur-xl"
                />

                <div className="relative bg-gradient-to-r from-champagne-500 to-rose-400 rounded-2xl px-8 py-4 font-semibold shadow-2xl">
                  <div className="flex items-center gap-3">
                    {isOpening ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Package size={20} />
                        </motion.div>
                        <span>Unboxing...</span>
                      </>
                    ) : (
                      <>
                        <Package size={20} />
                        <span>Tap to Unbox Your Surprise</span>
                        <Sparkles size={20} className="group-hover:animate-pulse" />
                      </>
                    )}
                  </div>
                </div>
              </motion.button>

              <motion.p
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="text-xs text-white/50 mt-4"
              >
                ✨ Tap the parcel to reveal your graduation gift
              </motion.p>
            </motion.div>

            {/* Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 text-center"
            >
              <div className="glass rounded-xl px-4 py-2 inline-block text-xs text-white/60">
                <span className="font-mono">Shipped with ❤️ • Est. Delivery: Today</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ParcelScreen;

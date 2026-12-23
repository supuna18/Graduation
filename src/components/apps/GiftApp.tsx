import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { rashmiData } from '../../config/rashmiData';

const GiftApp = () => {
  const [isClaimed, setIsClaimed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClaimGift = () => {
    setIsAnimating(true);

    // Multiple confetti bursts
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        setIsAnimating(false);
        setIsClaimed(true);
        return;
      }

      confetti({
        particleCount: 3,
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
        colors: ['#FBBF24', '#FB7185', '#F472B6', '#8B5CF6', '#F59E0B']
      });
    }, 50);

    // Add kiss/heart emojis floating up
    const kissInterval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        clearInterval(kissInterval);
        return;
      }

      // Create floating kiss emojis
      confetti({
        particleCount: 1,
        startVelocity: 30,
        spread: 360,
        origin: { x: randomInRange(0.3, 0.7), y: 0.8 },
        colors: ['#FF1493'],
        shapes: ['circle'],
        scalar: 2,
        gravity: -0.5,
        drift: randomInRange(-0.5, 0.5)
      });
    }, 200);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {!isClaimed ? (
        <>
          {/* Gift Box */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={isAnimating ? {
                rotate: [0, -10, 10, -10, 10, 0],
                scale: [1, 1.1, 1, 1.1, 1],
              } : {
                y: [0, -10, 0],
              }}
              transition={isAnimating ? {
                duration: 0.5,
                repeat: Infinity,
              } : {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-9xl mb-6 inline-block"
            >
              🎁
            </motion.div>
            <h3 className="text-4xl font-display font-bold mb-3">
              {rashmiData.giftVoucher.title}
            </h3>
            <p className="text-lg text-white/70">
              {rashmiData.giftVoucher.description}
            </p>
          </motion.div>

          {/* Voucher Card */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-3xl p-8 mb-8 relative overflow-hidden"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-champagne-500/30 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-champagne-500/30 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-champagne-500/30 rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-champagne-500/30 rounded-br-3xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Sparkles size={24} className="text-champagne-500" />
                <span className="text-sm font-semibold text-champagne-500 uppercase tracking-wider">
                  Graduation Gift Voucher
                </span>
                <Sparkles size={24} className="text-champagne-500" />
              </div>

              <div className="space-y-4 mb-8">
                <div className="text-center">
                  <div className="text-sm text-white/60 mb-1">Amount</div>
                  <div className="text-3xl font-bold font-display bg-gradient-to-r from-champagne-500 to-rose-400 bg-clip-text text-transparent">
                    {rashmiData.giftVoucher.amount}
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <div className="text-sm text-white/80 text-center italic">
                    {rashmiData.giftVoucher.message}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="text-white/60">Valid Until</div>
                    <div className="font-semibold">{rashmiData.giftVoucher.validUntil}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/60">Recipient</div>
                    <div className="font-semibold">{rashmiData.name}</div>
                  </div>
                </div>
              </div>

              {/* Claim Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClaimGift}
                disabled={isAnimating}
                className="w-full bg-gradient-to-r from-champagne-500 to-rose-400 rounded-xl py-4 font-semibold text-white shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Gift size={20} />
                <span>{isAnimating ? 'Claiming...' : 'Claim Gift'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Info Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-sm text-white/50"
          >
            💝 A special celebration of your incredible achievement
          </motion.div>
        </>
      ) : (
        // Claimed State
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center"
          >
            <Check size={64} className="text-white" />
          </motion.div>

          <h3 className="text-4xl font-display font-bold mb-4">
            Gift Claimed! 🎉
          </h3>
          
          <div className="glass-strong rounded-2xl p-8 mb-6">
            <p className="text-lg text-white/90 mb-4">
              Your graduation gift has been successfully claimed!
            </p>
            <p className="text-white/70">
              This is just the beginning of many more celebrations and achievements to come.
              Enjoy this special moment and use it for something that brings you joy!
            </p>
          </div>

          <div className="text-6xl">
            🎓 ✨ 💋 ❤️ 💕 ✨ 🎓
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GiftApp;

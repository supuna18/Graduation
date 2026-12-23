import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, SkipForward } from 'lucide-react';
import { rashmiData } from '../../config/rashmiData';

const LetterApp = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showSignature, setShowSignature] = useState(false);
  
  const fullText = rashmiData.letter.content;
  const typingSpeed = 30; // milliseconds per character

  useEffect(() => {
    if (!isTyping) {
      setDisplayedText(fullText);
      setShowSignature(true);
      return;
    }

    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTyping(false);
        setShowSignature(true);
        clearInterval(timer);
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, [isTyping, fullText]);

  const handleSkip = () => {
    setIsTyping(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Letter Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <Heart size={48} className="text-rose-400 mx-auto mb-4" />
        <h3 className="text-4xl font-display font-bold mb-2">
          {rashmiData.letter.title}
        </h3>
        <div className="w-24 h-1 bg-gradient-to-r from-champagne-500 to-rose-400 mx-auto rounded-full" />
      </motion.div>

      {/* Letter Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-8 md:p-12 mb-6"
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="whitespace-pre-wrap leading-relaxed text-white/90">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-0.5 h-6 bg-champagne-500 ml-1"
              />
            )}
          </div>
          
          {/* Signature */}
          {showSignature && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 pt-8 border-t border-white/10"
            >
              <div className="text-3xl font-handwritten text-champagne-500">
                {rashmiData.letter.signature}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Skip Button */}
      {isTyping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center"
        >
          <button
            onClick={handleSkip}
            className="glass rounded-xl px-6 py-3 flex items-center gap-2 hover:bg-white/10 transition-colors"
          >
            <SkipForward size={18} />
            <span className="text-sm">Skip Animation</span>
          </button>
        </motion.div>
      )}

      {/* Decorative Hearts */}
      {showSignature && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
          className="text-center mt-8 text-4xl"
        >
          💕 ✨ 🎓 ✨ 💕
        </motion.div>
      )}
    </div>
  );
};

export default LetterApp;

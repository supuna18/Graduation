import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { rashmiData } from '../../config/rashmiData';

const MemoriesApp = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});
  const photos = rashmiData.photos;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleImageError = (id: number) => {
    setImageError((prev) => ({ ...prev, [id]: true }));
  };

  const currentPhoto = photos[currentIndex];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-display font-bold mb-2">Memory Gallery</h3>
        <p className="text-white/70">Cherished moments from an incredible journey</p>
      </div>

      {/* Main Photo Viewer */}
      <div className="relative aspect-[4/3] md:aspect-video mb-6 rounded-2xl overflow-hidden glass">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute inset-0 flex items-center justify-center bg-midnight-900"
          >
            {imageError[currentPhoto.id] ? (
              // Fallback placeholder
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-champagne-500 to-rose-400 flex items-center justify-center">
                  <ImageIcon size={48} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-lg mb-2">Photo {currentPhoto.id}</div>
                  <div className="text-sm text-white/60 mb-1">{currentPhoto.caption}</div>
                  <div className="text-xs text-white/40">{currentPhoto.date}</div>
                </div>
                <div className="text-xs text-white/50 max-w-sm">
                  Add your photo as <span className="font-mono bg-white/10 px-2 py-1 rounded">{currentPhoto.src}</span>
                </div>
              </div>
            ) : (
              <img
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                onError={() => handleImageError(currentPhoto.id)}
                className="w-full h-full object-contain"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-strong flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-strong flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <ChevronRight size={24} />
        </button>

        {/* Photo Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-strong px-4 py-2 rounded-full text-sm font-mono">
          {currentIndex + 1} / {photos.length}
        </div>
      </div>

      {/* Photo Info */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 mb-6"
      >
        <div className="text-xl font-semibold mb-2">{currentPhoto.caption}</div>
        <div className="text-sm text-white/60">{currentPhoto.date}</div>
      </motion.div>

      {/* Thumbnail Strip */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            onClick={() => setCurrentIndex(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden transition-all ${
              index === currentIndex
                ? 'ring-2 ring-champagne-500 scale-110'
                : 'opacity-50 hover:opacity-100'
            }`}
          >
            {imageError[photo.id] ? (
              <div className="w-full h-full bg-gradient-to-br from-champagne-500/20 to-rose-400/20 flex items-center justify-center">
                <ImageIcon size={20} className="text-white/50" />
              </div>
            ) : (
              <img
                src={photo.src}
                alt={`Thumbnail ${photo.id}`}
                onError={() => handleImageError(photo.id)}
                className="w-full h-full object-cover"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MemoriesApp;

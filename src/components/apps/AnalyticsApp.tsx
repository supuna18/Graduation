import { motion } from 'framer-motion';
import { TrendingUp, Award } from 'lucide-react';
import { rashmiData } from '../../config/rashmiData';

const AnalyticsApp = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp size={32} className="text-champagne-500" />
          <h3 className="text-3xl font-display font-bold">Performance Analytics</h3>
        </div>
        <p className="text-white/70">
          Data-driven insights into an exceptional journey
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {rashmiData.analytics.map((metric, index) => {
          const colorMap: Record<string, string> = {
            rose: 'from-rose-500 to-pink-500',
            champagne: 'from-champagne-500 to-yellow-500',
            blue: 'from-blue-500 to-cyan-500',
            gold: 'from-yellow-500 to-orange-500',
          };
          
          const gradient = colorMap[metric.color] || colorMap.rose;
          const isInfinity = metric.value === '∞';
          const percentage = isInfinity ? 100 : Number(metric.value);
          
          return (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-lg">{metric.label}</span>
                <span className={`text-2xl font-bold font-mono bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                  {isInfinity ? '∞' : `${metric.value}%`}
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${gradient} rounded-full`}
                />
                
                {isInfinity && (
                  <motion.div
                    animate={{
                      x: ['-100%', '400%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-xl p-4 text-center"
        >
          <div className="text-3xl font-bold font-mono text-champagne-500 mb-1">
            4
          </div>
          <div className="text-sm text-white/70">Years of Excellence</div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-xl p-4 text-center"
        >
          <div className="text-3xl font-bold font-mono text-rose-400 mb-1">
            100%
          </div>
          <div className="text-sm text-white/70">Dedication Level</div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="glass rounded-xl p-4 text-center"
        >
          <div className="text-3xl font-bold font-mono text-blue-400 mb-1">
            ∞
          </div>
          <div className="text-sm text-white/70">Future Potential</div>
        </motion.div>
      </div>

      {/* Achievement Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="glass rounded-2xl p-8 text-center bg-gradient-to-br from-champagne-500/10 to-rose-500/10"
      >
        <Award size={48} className="text-champagne-500 mx-auto mb-4" />
        <div className="text-2xl font-display font-bold mb-2">
          Elite Performance Achieved
        </div>
        <div className="text-white/80">
          From data analysis to supply chain mastery, excellence in every dimension
        </div>
      </motion.div>
    </div>
  );
};

export default AnalyticsApp;

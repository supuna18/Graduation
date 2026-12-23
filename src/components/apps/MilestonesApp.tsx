import { motion } from 'framer-motion';
import { School, GraduationCap, BarChart3, Trophy, CheckCircle } from 'lucide-react';
import { rashmiData } from '../../config/rashmiData';

const iconMap: Record<string, any> = {
  School,
  GraduationCap,
  BarChart3,
  Trophy,
};

const colorMap: Record<string, string> = {
  rose: 'from-rose-500 to-pink-500',
  champagne: 'from-champagne-500 to-yellow-500',
  blue: 'from-blue-500 to-cyan-500',
  gold: 'from-yellow-500 to-orange-500',
};

const MilestonesApp = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h3 className="text-3xl font-display font-bold mb-2">Her Journey</h3>
        <p className="text-white/70">A timeline of excellence and achievement</p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-500 via-champagne-500 to-yellow-500" />

        {/* Milestones */}
        <div className="space-y-8">
          {rashmiData.milestones.map((milestone, index) => {
            const Icon = iconMap[milestone.icon] || School;
            const gradient = colorMap[milestone.color] || colorMap.rose;
            
            return (
              <motion.div
                key={milestone.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-20"
              >
                {/* Icon */}
                <div className={`absolute left-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                  <Icon size={28} className="text-white" />
                </div>

                {/* Content Card */}
                <div className={`glass rounded-2xl p-6 ${milestone.highlighted ? 'ring-2 ring-champagne-500/50' : ''}`}>
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-xl font-bold">{milestone.title}</h4>
                    {milestone.highlighted && (
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-champagne-500/20 text-champagne-500 text-xs font-semibold">
                        <CheckCircle size={14} />
                        <span>Unlocked Today!</span>
                      </div>
                    )}
                  </div>
                  <p className="text-white/80">{milestone.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Celebration Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-12 text-center glass rounded-2xl p-6"
      >
        <div className="text-4xl mb-3">🎓✨</div>
        <div className="text-xl font-display font-bold mb-2">
          Every step led to this moment
        </div>
        <div className="text-white/70">
          Celebrating an extraordinary journey of dedication and success
        </div>
      </motion.div>
    </div>
  );
};

export default MilestonesApp;

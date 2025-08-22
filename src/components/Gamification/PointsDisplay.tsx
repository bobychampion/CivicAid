import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, Award } from 'lucide-react';

interface PointsDisplayProps {
  points: number;
  level: number;
  nextLevelPoints?: number;
}

const PointsDisplay: React.FC<PointsDisplayProps> = ({ 
  points, 
  level, 
  nextLevelPoints = (level * 100) + 50 
}) => {
  const progress = ((points % 100) / 100) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Star className="mr-2" size={24} />
          <div>
            <h3 className="text-lg font-semibold">Level {level}</h3>
            <p className="text-blue-100 text-sm">Citizen Contributor</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{points}</div>
          <div className="text-blue-100 text-sm">Total Points</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress to Level {level + 1}</span>
          <span>{points % 100}/{100}</span>
        </div>
        <div className="bg-blue-400 rounded-full h-2">
          <motion.div
            className="bg-white rounded-full h-2"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center">
          <TrendingUp size={16} className="mr-1" />
          <span>+{Math.floor(Math.random() * 20) + 5} this week</span>
        </div>
        <div className="flex items-center">
          <Award size={16} className="mr-1" />
          <span>Next: {100 - (points % 100)} pts</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PointsDisplay;

import React from 'react';
import { Badge } from '../../types';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

interface BadgeDisplayProps {
  badges: Badge[];
  size?: 'small' | 'medium' | 'large';
}

const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ badges, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-8 h-8 text-xs',
    medium: 'w-12 h-12 text-sm',
    large: 'w-16 h-16 text-base'
  };

  if (badges.length === 0) {
    return (
      <div className="text-center py-4">
        <Award className="mx-auto text-gray-400 mb-2" size={32} />
        <p className="text-gray-500 text-sm">No badges earned yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {badges.map((badge, index) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="text-center group cursor-pointer"
        >
          <div className={`${sizeClasses[size]} ${badge.color} rounded-full flex items-center justify-center mx-auto mb-2 transition-transform group-hover:scale-110`}>
            <span className="text-xl">{badge.icon}</span>
          </div>
          <h4 className="font-medium text-gray-900 text-xs">{badge.name}</h4>
          <p className="text-gray-600 text-xs mt-1">{badge.description}</p>
          <p className="text-gray-400 text-xs mt-1">
            {new Date(badge.earnedAt).toLocaleDateString()}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default BadgeDisplay;

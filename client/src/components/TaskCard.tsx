import React from 'react';
import { motion } from 'framer-motion';
import { TaskState, getCardStatus } from '../types/index';

interface TaskCardProps {
  title: string;
  state: TaskState;
}

const statusColors: Record<string, string> = {
  'chờ xử lý': 'text-gray-400 bg-gray-800',
  'đang chuyển...': 'text-yellow-400 bg-yellow-900/30',
  'đang thu thập...': 'text-cyan-400 bg-cyan-900/30',
  'đang xử lý': 'text-blue-400 bg-blue-900/30',
  'bàn giao': 'text-purple-400 bg-purple-900/30',
  'hoàn tất': 'text-amber-400 bg-amber-900/30',
  'xong': 'text-emerald-400 bg-emerald-900/30',
  'lỗi': 'text-red-400 bg-red-900/30',
};

const statusDots: Record<string, string> = {
  'chờ xử lý': 'bg-gray-400',
  'đang chuyển...': 'bg-yellow-400 animate-ping',
  'đang thu thập...': 'bg-cyan-400 animate-pulse',
  'đang xử lý': 'bg-blue-400 animate-pulse',
  'bàn giao': 'bg-purple-400 animate-ping',
  'hoàn tất': 'bg-amber-400 animate-pulse',
  'xong': 'bg-emerald-400',
  'lỗi': 'bg-red-400',
};

export const TaskCard: React.FC<TaskCardProps> = ({ title, state }) => {
  const statusLabel = getCardStatus(state);
  const colorClass = statusColors[statusLabel] || 'text-gray-400 bg-gray-800';
  const dotClass = statusDots[statusLabel] || 'bg-gray-400';

  return (
    <motion.div
      layoutId="task-card"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        layout: { type: 'spring', stiffness: 300, damping: 35 },
        opacity: { duration: 0.2 },
      }}
      className="bg-dark-600 border border-dark-400 rounded-xl p-4 shadow-lg shadow-black/40 w-full"
    >
      {/* Card header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Task
        </span>
        <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
          {statusLabel}
        </div>
      </div>

      {/* Task title */}
      <p className="text-gray-200 text-sm font-medium leading-snug line-clamp-3">
        {title}
      </p>

      {/* State indicator */}
      <div className="mt-3 pt-3 border-t border-dark-400">
        <p className="text-gray-600 text-xs font-mono">{state}</p>
      </div>
    </motion.div>
  );
};

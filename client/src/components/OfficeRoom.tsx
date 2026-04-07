import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoomConfig, RoomStatus, TaskState, TokenUsage, getCardLocation } from '../types/index';
import { TaskCard } from './TaskCard';

interface OfficeRoomProps {
  room: RoomConfig;
  status: RoomStatus;
  task: { title: string; state: TaskState } | null;
  tokenUsage: TokenUsage | null;
}

const statusConfig: Record<RoomStatus, { label: string; color: string; bg: string; border: string }> = {
  idle: {
    label: 'Chờ',
    color: 'text-gray-500',
    bg: 'bg-gray-800/40',
    border: 'border-dark-500',
  },
  waiting: {
    label: 'Đang chờ',
    color: 'text-yellow-400',
    bg: 'bg-yellow-900/10',
    border: 'border-yellow-800/50',
  },
  working: {
    label: 'Đang xử lý',
    color: 'text-blue-400',
    bg: 'bg-blue-900/10',
    border: 'border-blue-700/50',
  },
  completed: {
    label: 'Hoàn thành',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/10',
    border: 'border-emerald-800/40',
  },
  error: {
    label: 'Lỗi',
    color: 'text-red-400',
    bg: 'bg-red-900/10',
    border: 'border-red-800/50',
  },
  credit_error: {
    label: 'Hết credit',
    color: 'text-orange-400',
    bg: 'bg-orange-900/15',
    border: 'border-orange-700/60',
  },
};

const roomColors: Record<string, { accent: string; number: string }> = {
  research: { accent: 'text-teal-400', number: 'bg-teal-700/50 text-teal-300' },
  gpt: { accent: 'text-violet-400', number: 'bg-violet-700/50 text-violet-300' },
  claude: { accent: 'text-cyan-400', number: 'bg-cyan-800/50 text-cyan-300' },
  boss: { accent: 'text-amber-400', number: 'bg-amber-800/50 text-amber-300' },
};

function formatTokens(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return n.toString();
}

export const OfficeRoom: React.FC<OfficeRoomProps> = ({ room, status, task, tokenUsage }) => {
  const cfg = statusConfig[status];
  const colors = roomColors[room.id];
  const cardLocation = task ? getCardLocation(task.state) : null;
  const showCard = cardLocation === room.id;
  const isError = status === 'error' || status === 'credit_error';

  return (
    <motion.div
      layout
      animate={{
        boxShadow:
          status === 'working'
            ? '0 0 30px rgba(99, 102, 241, 0.15), 0 0 60px rgba(99, 102, 241, 0.05)'
            : status === 'waiting'
            ? '0 0 20px rgba(234, 179, 8, 0.08)'
            : status === 'completed'
            ? '0 0 20px rgba(52, 211, 153, 0.08)'
            : status === 'credit_error'
            ? '0 0 25px rgba(234, 88, 12, 0.15), 0 0 50px rgba(234, 88, 12, 0.05)'
            : 'none',
      }}
      transition={{ duration: 0.4 }}
      className={`
        relative flex flex-col rounded-2xl border ${cfg.border} ${cfg.bg}
        p-5 transition-colors duration-300 min-h-[320px]
      `}
    >
      {/* Room header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center ${colors.number}`}>
              {room.number}
            </span>
            <h3 className="text-white font-semibold text-sm">{room.name}</h3>
          </div>
          <p className={`text-xs font-medium ${colors.accent} ml-8`}>{room.agentName}</p>
        </div>

        {/* Status badge */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${cfg.border} text-xs font-medium ${cfg.color}`}>
          {status === 'working' && (
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="w-1.5 h-1.5 rounded-full bg-blue-400"
            />
          )}
          {status === 'waiting' && (
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-yellow-400"
            />
          )}
          {status === 'credit_error' && (
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-1.5 h-1.5 rounded-full bg-orange-400"
            />
          )}
          {(status === 'idle' || status === 'completed' || status === 'error') && (
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                status === 'completed' ? 'bg-emerald-400' : status === 'error' ? 'bg-red-400' : 'bg-gray-600'
              }`}
            />
          )}
          {cfg.label}
        </div>
      </div>

      {/* Agent role description */}
      <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">
        {room.role}
      </p>

      {/* Token usage */}
      <AnimatePresence>
        {tokenUsage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-4 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-dark-700/60 border border-dark-500/50">
              <span className="text-gray-600 text-[10px] font-medium uppercase tracking-wider">Token</span>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-[10px] font-mono text-emerald-500/80">
                  ↓ {formatTokens(tokenUsage.inputTokens)}
                </span>
                <span className="text-dark-400">·</span>
                <span className="text-[10px] font-mono text-blue-400/80">
                  ↑ {formatTokens(tokenUsage.outputTokens)}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Divider */}
      <div className="border-t border-dark-500 mb-4" />

      {/* Task card slot */}
      <div className="min-h-[110px] flex items-end">
        <AnimatePresence mode="popLayout">
          {showCard && task && (
            <div className="w-full">
              <TaskCard title={task.title} state={task.state} />
            </div>
          )}
        </AnimatePresence>

        {!showCard && (
          <div className="w-full border border-dashed border-dark-500/60 rounded-xl h-24 flex items-center justify-center">
            <span className="text-gray-700 text-xs">chờ task</span>
          </div>
        )}
      </div>

      {/* Working overlay pulse */}
      {status === 'working' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.04, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-2xl bg-blue-400 pointer-events-none"
        />
      )}

      {/* Credit error overlay */}
      {status === 'credit_error' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.06, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute inset-0 rounded-2xl bg-orange-500 pointer-events-none"
        />
      )}
    </motion.div>
  );
};

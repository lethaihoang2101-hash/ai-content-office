import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkflowLog } from '../types/index';

interface ActivityLogProps {
  logs: WorkflowLog[];
}

const typeColors: Record<string, string> = {
  info: 'text-gray-400',
  success: 'text-emerald-400',
  warning: 'text-yellow-400',
  error: 'text-red-400',
};

const typePrefixes: Record<string, string> = {
  info: '›',
  success: '✓',
  warning: '⚠',
  error: '✕',
};

export const ActivityLog: React.FC<ActivityLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-dark-600 flex items-center justify-between flex-shrink-0">
        <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
          Nhật ký hoạt động
        </h3>
        <span className="text-gray-600 text-xs">{logs.length} sự kiện</span>
      </div>

      {/* Log entries */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5 font-mono scrollbar-thin">
        {logs.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-700 text-xs">Đang chờ hoạt động...</p>
          </div>
        )}
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2 text-xs"
            >
              <span className="text-gray-700 shrink-0 mt-px">
                {new Date(log.timestamp).toLocaleTimeString('en-US', {
                  hour12: false,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
              <span className={`shrink-0 ${typeColors[log.type]}`}>
                {typePrefixes[log.type]}
              </span>
              <span className={`${typeColors[log.type]} leading-relaxed`}>
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

import React from 'react';
import { TaskState, getCardLocation } from '../types/index';
import { TaskCard } from './TaskCard';

interface OutputPanelProps {
  output: string | null;
  task: { title: string; state: TaskState } | null;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ output, task }) => {
  const showCompletedCard = task && getCardLocation(task.state) === 'output';

  // Determine which view to show
  const hasOutput = !!output;
  const hasTask = !!task;

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl flex flex-col overflow-hidden h-full">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-dark-600 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
            Output
          </h3>
          {hasOutput && (
            <span className="px-2 py-0.5 bg-emerald-900/40 text-emerald-400 text-xs rounded-full border border-emerald-800/50">
              Sẵn sàng
            </span>
          )}
        </div>
        <span className="text-gray-600 text-xs">Boss Agent — Kế hoạch cuối</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {/* Empty state */}
        {!hasOutput && !hasTask && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-dark-700 border border-dark-500 flex items-center justify-center text-2xl">
              📋
            </div>
            <div>
              <p className="text-gray-500 text-sm">Chưa có kết quả</p>
              <p className="text-gray-700 text-xs mt-1">
                Gửi task để bắt đầu workflow
              </p>
            </div>
          </div>
        )}

        {/* Loading state */}
        {!hasOutput && hasTask && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
            <p className="text-gray-500 text-sm">Đang xử lý workflow...</p>
          </div>
        )}

        {/* Output */}
        {hasOutput && (
          <div>
            {/* Completed task card */}
            {showCompletedCard && task && (
              <div className="mb-5">
                <TaskCard title={task.title} state={task.state} />
              </div>
            )}

            {/* Output text */}
            <pre className="text-gray-300 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

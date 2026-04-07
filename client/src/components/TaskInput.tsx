import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface TaskInputProps {
  onSubmit: (title: string) => void;
  isSubmitting: boolean;
  hasActiveTask: boolean;
  onReset: () => void;
}

const PRESET_TASK =
  'Generate 10 short-form video concepts to sell the Billiard Stroke Training Board in the US market.';

export const TaskInput: React.FC<TaskInputProps> = ({
  onSubmit,
  isSubmitting,
  hasActiveTask,
  onReset,
}) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };

  const handlePreset = () => {
    setValue(PRESET_TASK);
  };

  return (
    <div className="bg-dark-800 border-b border-dark-600 px-6 py-4">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
            Task Input
          </h2>
          {hasActiveTask && (
            <button
              onClick={onReset}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Reset workflow
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Describe the content task..."
            disabled={isSubmitting || hasActiveTask}
            className="flex-1 bg-dark-700 border border-dark-500 rounded-lg px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          />
          <button
            type="button"
            onClick={handlePreset}
            disabled={isSubmitting || hasActiveTask}
            className="px-4 py-2.5 bg-dark-600 hover:bg-dark-500 border border-dark-500 text-gray-400 hover:text-gray-200 text-sm rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
          >
            Use Preset
          </button>
          <motion.button
            type="submit"
            disabled={isSubmitting || hasActiveTask || !value.trim()}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Running...
              </span>
            ) : (
              'Run Workflow'
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
};

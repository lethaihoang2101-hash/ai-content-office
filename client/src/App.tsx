import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { OfficeRoom } from './components/OfficeRoom';
import { ActivityLog } from './components/ActivityLog';
import { OutputPanel } from './components/OutputPanel';
import { useWorkflow } from './hooks/useWorkflow';
import { RoomConfig } from './types/index';

const ROOMS: RoomConfig[] = [
  {
    id: 'research',
    name: 'Research Room',
    agentName: 'Research Agent',
    role: 'Thu thập dữ liệu từ Google + YouTube — tìm xu hướng, câu hỏi thường gặp, video phổ biến để làm nền tảng ý tưởng.',
    number: 1,
  },
  {
    id: 'gpt',
    name: 'Idea Room',
    agentName: 'GPT Agent',
    role: 'Dựa trên dữ liệu nghiên cứu, tạo 10 ý tưởng content ngắn với hook và visual concept.',
    number: 2,
  },
  {
    id: 'claude',
    name: 'Script Room',
    agentName: 'Claude Agent',
    role: 'Chọn 5 ý tưởng mạnh nhất, viết thành script video ngắn hoàn chỉnh với hook, body copy và CTA.',
    number: 3,
  },
  {
    id: 'boss',
    name: 'Review Room',
    agentName: 'Boss Agent',
    role: 'Đánh giá script theo tiềm năng chuyển đổi, xếp hạng và xây dựng kế hoạch thực thi.',
    number: 4,
  },
];

function App() {
  const {
    task,
    roomStates,
    logs,
    finalOutput,
    isSubmitting,
    connected,
    agentMode,
    creditError,
    tokenUsage,
    submitTask,
    resetWorkflow,
  } = useWorkflow();

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200 flex flex-col">
      {/* Header */}
      <Header connected={connected} />

      {/* Credit error banner */}
      <AnimatePresence>
        {creditError && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-orange-900/30 border-b border-orange-700/50 overflow-hidden"
          >
            <div className="max-w-screen-2xl mx-auto px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-orange-400 text-sm font-medium">
                  API đã hết credit — vui lòng nạp thêm để tiếp tục
                </span>
              </div>
              <button
                onClick={() => resetWorkflow()}
                className="text-xs text-orange-400/70 hover:text-orange-300 transition-colors"
              >
                Đóng
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task Input */}
      <TaskInput
        onSubmit={submitTask}
        isSubmitting={isSubmitting}
        hasActiveTask={isSubmitting || (!!task && task.state !== 'completed' && task.state !== 'failed')}
        onReset={resetWorkflow}
      />

      {/* Main content */}
      <main className="flex-1 px-6 py-6 max-w-screen-2xl mx-auto w-full">
        <div className="flex flex-col gap-6 h-full">

          {/* Office rooms */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {ROOMS.map((room) => (
                <OfficeRoom
                  key={room.id}
                  room={room}
                  status={roomStates[room.id]}
                  task={task ? { title: task.title, state: task.state } : null}
                  tokenUsage={tokenUsage[room.id]}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ minHeight: '340px' }}>
            <ActivityLog logs={logs} />
            <OutputPanel output={finalOutput} task={task} />
          </div>
        </div>
      </main>

      {/* Mode badge */}
      <div className="fixed bottom-4 right-4">
        <div className="px-3 py-1.5 bg-dark-700 border border-dark-500 rounded-full text-xs text-gray-500 font-mono">
          MODE: {agentMode.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

export default App;

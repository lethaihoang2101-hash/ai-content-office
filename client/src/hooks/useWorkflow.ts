import { useState, useEffect, useCallback, useRef } from 'react';
import socket, { SERVER_URL } from '../lib/socket';
import {
  Task,
  TaskState,
  RoomId,
  RoomStatus,
  RoomStateMap,
  WorkflowLog,
  TokenUsage,
  TokenUsageMap,
} from '../types/index';

const DEFAULT_ROOM_STATES: RoomStateMap = {
  research: 'idle',
  gpt: 'idle',
  claude: 'idle',
  boss: 'idle',
};

const DEFAULT_TOKEN_USAGE: TokenUsageMap = {
  research: null,
  gpt: null,
  claude: null,
  boss: null,
};

export function useWorkflow() {
  const [task, setTask] = useState<Task | null>(null);
  const [roomStates, setRoomStates] = useState<RoomStateMap>({ ...DEFAULT_ROOM_STATES });
  const [logs, setLogs] = useState<WorkflowLog[]>([]);
  const [finalOutput, setFinalOutput] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [agentMode, setAgentMode] = useState<string>('mock');
  const [creditError, setCreditError] = useState<string | null>(null);
  const [tokenUsage, setTokenUsage] = useState<TokenUsageMap>({ ...DEFAULT_TOKEN_USAGE });

  // Fetch server mode on mount
  useEffect(() => {
    fetch(`${SERVER_URL}/health`)
      .then((r) => r.json())
      .then((data) => setAgentMode(data.mode || 'mock'))
      .catch(() => setAgentMode('mock'));
  }, []);

  useEffect(() => {
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('task_created', (newTask: Task) => {
      setTask(newTask);
      setLogs([]);
      setFinalOutput(null);
      setRoomStates({ ...DEFAULT_ROOM_STATES });
    });

    socket.on('task_updated', ({ taskId, state }: { taskId: string; state: TaskState }) => {
      setTask((prev) => {
        if (!prev || prev.id !== taskId) return prev;
        return { ...prev, state };
      });
    });

    socket.on(
      'room_status_changed',
      ({ roomId, status }: { roomId: RoomId; status: RoomStatus }) => {
        setRoomStates((prev) => ({ ...prev, [roomId]: status }));
      }
    );

    socket.on('workflow_log', (log: WorkflowLog) => {
      setLogs((prev) => [...prev, log]);
    });

    socket.on('token_usage', ({ roomId, usage }: { roomId: RoomId; usage: TokenUsage }) => {
      setTokenUsage((prev) => ({ ...prev, [roomId]: usage }));
    });

    socket.on('workflow_completed', ({ bossOutput }: { taskId: string; bossOutput: string }) => {
      setFinalOutput(bossOutput);
      setIsSubmitting(false);
    });

    socket.on('workflow_failed', (data: { taskId: string; error: string; message?: string }) => {
      setIsSubmitting(false);
      if (data.error === 'credit_error') {
        setCreditError(data.message || 'Hết credit API');
      }
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('task_created');
      socket.off('task_updated');
      socket.off('room_status_changed');
      socket.off('workflow_log');
      socket.off('token_usage');
      socket.off('workflow_completed');
      socket.off('workflow_failed');
    };
  }, []);

  const submitTask = useCallback(async (title: string) => {
    if (!title.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setFinalOutput(null);
    setLogs([]);
    setRoomStates({ ...DEFAULT_ROOM_STATES });
    setTask(null);
    setCreditError(null);
    setTokenUsage({ ...DEFAULT_TOKEN_USAGE });

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() }),
      });

      if (!response.ok) {
        throw new Error('Failed to create task');
      }
    } catch (error) {
      console.error('Submit error:', error);
      setIsSubmitting(false);
    }
  }, [isSubmitting]);

  const resetWorkflow = useCallback(() => {
    setTask(null);
    setRoomStates({ ...DEFAULT_ROOM_STATES });
    setLogs([]);
    setFinalOutput(null);
    setIsSubmitting(false);
    setCreditError(null);
    setTokenUsage({ ...DEFAULT_TOKEN_USAGE });
  }, []);

  return {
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
  };
}

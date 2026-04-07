import { io, Socket } from 'socket.io-client';

// Auto-detect server URL:
// - In dev mode (port 5173): connect to same hostname on port 3001
// - In production (served from Express on port 3001): connect to same origin
const isDev = window.location.port === '5173';
const SERVER_URL = isDev
  ? `http://${window.location.hostname}:3001`
  : window.location.origin;

const socket: Socket = io(SERVER_URL, {
  transports: ['websocket', 'polling'],
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
});

export default socket;
export { SERVER_URL };

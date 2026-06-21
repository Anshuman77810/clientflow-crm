import '@testing-library/jest-dom';
import React from 'react';
import { vi } from 'vitest';

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserverMock,
});

// Mock HTMLCanvasElement.prototype.getContext
HTMLCanvasElement.prototype.getContext = vi.fn().mockImplementation(() => ({
  fillRect: vi.fn(),
  clearRect: vi.fn(),
  getImageData: vi.fn(() => ({ data: new Uint8Array(4) })),
  putImageData: vi.fn(),
  createImageData: vi.fn(() => ({})),
  setTransform: vi.fn(),
  drawImage: vi.fn(),
  save: vi.fn(),
  restore: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  stroke: vi.fn(),
  fill: vi.fn(),
  scale: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  measureText: vi.fn(() => ({ width: 100 })),
}));

// Mock standard storage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    clear: vi.fn(() => {
      store = {};
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key];
    }),
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock Recharts components directly to avoid type or payload resolution errors
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => children,
  AreaChart: () => null,
  Area: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  BarChart: () => null,
  Bar: () => null,
  Cell: () => null,
}));

import { 
  INITIAL_LEADS, 
  INITIAL_CUSTOMERS, 
  INITIAL_TASKS, 
  INITIAL_MEETINGS, 
  INITIAL_TEAM_MEMBERS, 
  INITIAL_INTEGRATIONS 
} from './constants';

// Mock Global Fetch API for secure offline pipeline environments
globalThis.fetch = vi.fn().mockImplementation((url, options) => {
  const method = options?.method?.toUpperCase() || 'GET';
  if (method === 'POST' || method === 'PUT') {
    let bodyObj = {};
    try {
      bodyObj = options?.body ? JSON.parse(options.body) : {};
    } catch (e) {}
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({
        id: `id-${Math.floor(Math.random() * 1000)}`,
        ...bodyObj
      }),
      clone: function() { return this; }
    } as unknown as Response);
  }
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve({
      leads: INITIAL_LEADS,
      customers: INITIAL_CUSTOMERS,
      tasks: INITIAL_TASKS,
      meetings: INITIAL_MEETINGS,
      teamMembers: INITIAL_TEAM_MEMBERS,
      integrations: INITIAL_INTEGRATIONS,
      notifications: [
        { id: 'n-1', title: 'High-Value Lead Boosted', description: 'AI scoring model promoted Wayne Enterprises to 98/100.', type: 'lead', timestamp: '5 mins ago', read: false },
        { id: 'n-2', title: 'Contract Review Due', description: 'Draft custom SLA contract before Wayne Ent alignments tomorrow.', type: 'task', timestamp: '2 hours ago', read: false },
        { id: 'n-3', title: 'Meeting Scheduled', description: 'Oliver Queen confirmed quarterly business review meeting.', type: 'meeting', timestamp: '1 day ago', read: true },
        { id: 'n-4', title: 'Monthly Revenue Peak reached', description: 'Workspace reached $216,000 threshold (+18% YoY growth).', type: 'revenue', timestamp: '2 days ago', read: true }
      ],
      chatLogs: [],
      roles: [],
      users: []
    }),
    clone: function() { return this; }
  } as unknown as Response);
});

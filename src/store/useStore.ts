import { create } from 'zustand';
import type { Tool, LeftPanelTab } from '../types';

interface AppState {
  zoom: number;
  panX: number;
  panY: number;
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  bottomPanelOpen: boolean;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleBottomPanel: () => void;
  leftPanelTab: LeftPanelTab;
  setLeftPanelTab: (tab: LeftPanelTab) => void;
  showGrid: boolean;
  snapEnabled: boolean;
  toggleGrid: () => void;
  toggleSnap: () => void;
}

export const useStore = create<AppState>((set) => ({
  zoom: 1,
  panX: 0,
  panY: 0,
  setZoom: (zoom) => set({ zoom }),
  setPan: (x, y) => set({ panX: x, panY: y }),
  activeTool: 'select',
  setActiveTool: (tool) => set({ activeTool: tool }),
  leftPanelOpen: true,
  rightPanelOpen: true,
  bottomPanelOpen: false,
  toggleLeftPanel: () => set((s) => ({ leftPanelOpen: !s.leftPanelOpen })),
  toggleRightPanel: () => set((s) => ({ rightPanelOpen: !s.rightPanelOpen })),
  toggleBottomPanel: () => set((s) => ({ bottomPanelOpen: !s.bottomPanelOpen })),
  leftPanelTab: 'elements',
  setLeftPanelTab: (tab) => set({ leftPanelTab: tab }),
  showGrid: true,
  snapEnabled: true,
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),
}));

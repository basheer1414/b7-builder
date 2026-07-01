import { create } from 'zustand';
import type { Tool, LeftPanelTab, DesignElement } from '../types';

interface AppState {
  // Viewport
  zoom: number;
  panX: number;
  panY: number;
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;

  // Tools
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;

  // Panels
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  bottomPanelOpen: boolean;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleBottomPanel: () => void;
  leftPanelTab: LeftPanelTab;
  setLeftPanelTab: (tab: LeftPanelTab) => void;

  // Canvas settings
  showGrid: boolean;
  snapEnabled: boolean;
  toggleGrid: () => void;
  toggleSnap: () => void;

  // Elements
  elements: DesignElement[];
  selectedIds: string[];
  addElement: (element: DesignElement) => void;
  updateElement: (id: string, updates: Partial<DesignElement>) => void;
  deleteElements: (ids: string[]) => void;
  selectElement: (id: string) => void;
  toggleSelectElement: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  setSelectedIds: (ids: string[]) => void;

  // Drawing state
  isDrawing: boolean;
  drawStart: { x: number; y: number } | null;
  setIsDrawing: (isDrawing: boolean) => void;
  setDrawStart: (point: { x: number; y: number } | null) => void;
}

export const useStore = create<AppState>((set) => ({
  // Viewport
  zoom: 1,
  panX: 0,
  panY: 0,
  setZoom: (zoom) => set({ zoom }),
  setPan: (x, y) => set({ panX: x, panY: y }),

  // Tools
  activeTool: 'select',
  setActiveTool: (tool) => set({ activeTool: tool }),

  // Panels
  leftPanelOpen: true,
  rightPanelOpen: true,
  bottomPanelOpen: false,
  toggleLeftPanel: () => set((s) => ({ leftPanelOpen: !s.leftPanelOpen })),
  toggleRightPanel: () => set((s) => ({ rightPanelOpen: !s.rightPanelOpen })),
  toggleBottomPanel: () => set((s) => ({ bottomPanelOpen: !s.bottomPanelOpen })),
  leftPanelTab: 'elements',
  setLeftPanelTab: (tab) => set({ leftPanelTab: tab }),

  // Canvas settings
  showGrid: true,
  snapEnabled: true,
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),

  // Elements
  elements: [],
  selectedIds: [],
  addElement: (element) => set((s) => ({ elements: [...s.elements, element] })),
  updateElement: (id, updates) =>
    set((s) => ({
      elements: s.elements.map((el) => (el.id === id ? { ...el, ...updates } : el)),
    })),
  deleteElements: (ids) =>
    set((s) => ({
      elements: s.elements.filter((el) => !ids.includes(el.id)),
      selectedIds: s.selectedIds.filter((id) => !ids.includes(id)),
    })),
  selectElement: (id) => set({ selectedIds: [id] }),
  toggleSelectElement: (id) =>
    set((s) => ({
      selectedIds: s.selectedIds.includes(id)
        ? s.selectedIds.filter((sid) => sid !== id)
        : [...s.selectedIds, id],
    })),
  selectAll: () => set((s) => ({ selectedIds: s.elements.map((el) => el.id) })),
  clearSelection: () => set({ selectedIds: [] }),
  setSelectedIds: (ids) => set({ selectedIds: ids }),

  // Drawing state
  isDrawing: false,
  drawStart: null,
  setIsDrawing: (isDrawing) => set({ isDrawing }),
  setDrawStart: (point) => set({ drawStart: point }),
}));

import { useEffect } from 'react';
import { TopBar } from './components/TopBar/TopBar';
import { LeftPanel } from './components/LeftPanel/LeftPanel';
import { RightPanel } from './components/RightPanel/RightPanel';
import { BottomPanel } from './components/BottomPanel/BottomPanel';
import { Canvas } from './components/Canvas/Canvas';
import { useStore } from './store/useStore';
import type { Tool } from './types';

function App() {
  const { setActiveTool, toggleBottomPanel, leftPanelOpen, rightPanelOpen, bottomPanelOpen, selectedIds, deleteElements, selectAll } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        toggleBottomPanel();
        return;
      }

      // Ctrl+A to select all
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        selectAll();
        return;
      }

      // Delete/Backspace to remove selected elements
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds.length > 0) {
        e.preventDefault();
        deleteElements(selectedIds);
        return;
      }

      const keyMap: Record<string, Tool> = {
        v: 'select',
        f: 'frame',
        r: 'rectangle',
        o: 'ellipse',
        l: 'line',
        t: 'text',
        h: 'hand',
        z: 'zoom',
      };

      if (!e.ctrlKey && !e.metaKey && !e.altKey && keyMap[e.key]) {
        setActiveTool(keyMap[e.key]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveTool, toggleBottomPanel, selectedIds, deleteElements, selectAll]);

  return (
    <div className="h-full w-full flex flex-col bg-[#1e1e1e]">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        {leftPanelOpen && <LeftPanel />}
        <div className="flex flex-col flex-1 overflow-hidden">
          <Canvas />
          {bottomPanelOpen && <BottomPanel />}
        </div>
        {rightPanelOpen && <RightPanel />}
      </div>
    </div>
  );
}

export default App;

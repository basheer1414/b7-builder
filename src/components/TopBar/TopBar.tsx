import {
  MousePointer2,
  Frame,
  Square,
  Circle,
  Minus,
  Type,
  Hand,
  ZoomIn,
  Undo2,
  Redo2,
  Grid3x3,
  Magnet,
  Play,
  Download,
  Settings,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { Tool } from '../../types';

const tools: { tool: Tool; icon: React.ReactNode; label: string }[] = [
  { tool: 'select', icon: <MousePointer2 size={18} />, label: 'Select (V)' },
  { tool: 'frame', icon: <Frame size={18} />, label: 'Frame (F)' },
  { tool: 'rectangle', icon: <Square size={18} />, label: 'Rectangle (R)' },
  { tool: 'ellipse', icon: <Circle size={18} />, label: 'Ellipse (O)' },
  { tool: 'line', icon: <Minus size={18} />, label: 'Line (L)' },
  { tool: 'text', icon: <Type size={18} />, label: 'Text (T)' },
  { tool: 'hand', icon: <Hand size={18} />, label: 'Hand (H)' },
  { tool: 'zoom', icon: <ZoomIn size={18} />, label: 'Zoom (Z)' },
];

export function TopBar() {
  const { activeTool, setActiveTool, zoom, showGrid, snapEnabled, toggleGrid, toggleSnap } = useStore();

  return (
    <div className="h-12 bg-[#1e1e1e] border-b border-[#333] flex items-center px-4 gap-2 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-4">
        <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-sm">
          B7
        </div>
      </div>

      {/* Undo/Redo */}
      <button className="p-1.5 text-gray-400 hover:text-white hover:bg-[#333] rounded" title="Undo">
        <Undo2 size={16} />
      </button>
      <button className="p-1.5 text-gray-400 hover:text-white hover:bg-[#333] rounded" title="Redo">
        <Redo2 size={16} />
      </button>

      <div className="w-px h-6 bg-[#333] mx-2" />

      {/* Tool buttons */}
      <div className="flex items-center gap-0.5">
        {tools.map(({ tool, icon, label }) => (
          <button
            key={tool}
            onClick={() => setActiveTool(tool)}
            className={`p-1.5 rounded ${
              activeTool === tool ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-[#333]'
            }`}
            title={label}
          >
            {icon}
          </button>
        ))}
      </div>

      <div className="w-px h-6 bg-[#333] mx-2" />

      {/* Zoom display */}
      <span className="text-gray-300 text-xs min-w-[40px] text-center">{Math.round(zoom * 100)}%</span>

      <div className="w-px h-6 bg-[#333] mx-2" />

      {/* Grid & Snap toggles */}
      <button
        onClick={toggleGrid}
        className={`p-1.5 rounded ${showGrid ? 'bg-[#333] text-white' : 'text-gray-400 hover:text-white hover:bg-[#333]'}`}
        title="Toggle Grid"
      >
        <Grid3x3 size={16} />
      </button>
      <button
        onClick={toggleSnap}
        className={`p-1.5 rounded ${snapEnabled ? 'bg-[#333] text-white' : 'text-gray-400 hover:text-white hover:bg-[#333]'}`}
        title="Toggle Snap"
      >
        <Magnet size={16} />
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Action buttons */}
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs rounded">
        <Play size={14} />
        Preview
      </button>
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#333] hover:bg-[#444] text-white text-xs rounded">
        <Download size={14} />
        Export
      </button>
      <button className="p-1.5 text-gray-400 hover:text-white hover:bg-[#333] rounded" title="Settings">
        <Settings size={16} />
      </button>
    </div>
  );
}

import { Copy, Maximize2, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../store/useStore';

const codeTabs = ['JSX', 'HTML', 'CSS', 'Tailwind'] as const;

export function BottomPanel() {
  const { toggleBottomPanel } = useStore();
  const [activeTab, setActiveTab] = useState<(typeof codeTabs)[number]>('JSX');

  return (
    <div className="h-48 bg-[#1e1e1e] border-t border-[#333] flex flex-col shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#333]">
        <div className="flex items-center gap-1">
          {codeTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 text-xs rounded ${
                activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-[#333]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 text-gray-400 hover:text-white hover:bg-[#333] rounded" title="Copy">
            <Copy size={14} />
          </button>
          <button className="p-1 text-gray-400 hover:text-white hover:bg-[#333] rounded" title="Maximize">
            <Maximize2 size={14} />
          </button>
          <button
            onClick={toggleBottomPanel}
            className="p-1 text-gray-400 hover:text-white hover:bg-[#333] rounded"
            title="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Code area */}
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-xs text-gray-400 font-mono">
          {`// Select an element to view its ${activeTab} code`}
        </pre>
      </div>
    </div>
  );
}

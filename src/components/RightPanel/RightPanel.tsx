import { Settings, FileText } from 'lucide-react';

export function RightPanel() {
  return (
    <div className="w-64 bg-[#252525] border-l border-[#333] flex flex-col shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#333]">
        <h2 className="text-sm font-medium text-white">Properties</h2>
      </div>

      {/* Empty state */}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500 text-sm">No element selected</p>
      </div>

      {/* Quick access */}
      <div className="border-t border-[#333] p-3 flex flex-col gap-2">
        <h3 className="text-xs text-gray-400 uppercase tracking-wide">Quick Access</h3>
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-[#333] rounded w-full text-left">
          <Settings size={14} />
          Design System Settings
        </button>
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-[#333] rounded w-full text-left">
          <FileText size={14} />
          Page Settings
        </button>
      </div>
    </div>
  );
}

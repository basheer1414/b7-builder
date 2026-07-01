import { LayoutTemplate, Component, Palette, Layers, FolderTree, Search, Square, Circle, Minus, Type, Frame } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { LeftPanelTab, DesignElement } from '../../types';

const tabs: { tab: LeftPanelTab; icon: React.ReactNode; label: string }[] = [
  { tab: 'templates', icon: <LayoutTemplate size={16} />, label: 'Templates' },
  { tab: 'elements', icon: <Component size={16} />, label: 'Elements' },
  { tab: 'library', icon: <Palette size={16} />, label: 'Library' },
  { tab: 'layers', icon: <Layers size={16} />, label: 'Layers' },
  { tab: 'files', icon: <FolderTree size={16} />, label: 'Files' },
];

const templateCategories = ['Landing Pages', 'Dashboards', 'E-commerce', 'Mobile Apps', 'Forms'];
const elementCategories = ['Buttons', 'Inputs', 'Cards', 'Navigation', 'Modals', 'Tables'];
const libraryCategories = ['Icons', 'Illustrations', 'Photos', 'Gradients', 'Patterns'];

function getElementIcon(element: DesignElement) {
  switch (element.type) {
    case 'rectangle':
      return <Square size={14} />;
    case 'ellipse':
      return <Circle size={14} />;
    case 'line':
      return <Minus size={14} />;
    case 'text':
      return <Type size={14} />;
    case 'frame':
      return <Frame size={14} />;
    default:
      return <Square size={14} />;
  }
}

export function LeftPanel() {
  const { leftPanelTab, setLeftPanelTab, elements, selectedIds, selectElement } = useStore();

  const renderContent = () => {
    switch (leftPanelTab) {
      case 'templates':
        return (
          <div className="flex flex-col gap-1">
            {templateCategories.map((cat) => (
              <div key={cat} className="px-3 py-2 text-sm text-gray-300 hover:bg-[#333] rounded cursor-pointer">
                {cat}
              </div>
            ))}
          </div>
        );
      case 'elements':
        return (
          <div className="flex flex-col gap-1">
            {elementCategories.map((cat) => (
              <div key={cat} className="px-3 py-2 text-sm text-gray-300 hover:bg-[#333] rounded cursor-pointer">
                {cat}
              </div>
            ))}
          </div>
        );
      case 'library':
        return (
          <div className="flex flex-col gap-1">
            {libraryCategories.map((cat) => (
              <div key={cat} className="px-3 py-2 text-sm text-gray-300 hover:bg-[#333] rounded cursor-pointer">
                {cat}
              </div>
            ))}
          </div>
        );
      case 'layers':
        if (elements.length === 0) {
          return (
            <div className="flex items-center justify-center h-32 text-gray-500 text-sm">
              No layers yet
            </div>
          );
        }
        return (
          <div className="flex flex-col gap-0.5">
            {[...elements].reverse().map((element) => {
              const isSelected = selectedIds.includes(element.id);
              return (
                <div
                  key={element.id}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded cursor-pointer text-sm ${
                    isSelected
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'text-gray-300 hover:bg-[#333] border border-transparent'
                  }`}
                  onClick={() => selectElement(element.id)}
                >
                  <span className="shrink-0 text-gray-400">{getElementIcon(element)}</span>
                  <span className="truncate">{element.name}</span>
                </div>
              );
            })}
          </div>
        );
      case 'files':
        return (
          <div className="flex items-center justify-center h-32 text-gray-500 text-sm">
            No files yet
          </div>
        );
    }
  };

  return (
    <div className="w-60 bg-[#252525] border-r border-[#333] flex flex-col shrink-0">
      {/* Tabs */}
      <div className="flex items-center border-b border-[#333]">
        {tabs.map(({ tab, icon, label }) => (
          <button
            key={tab}
            onClick={() => setLeftPanelTab(tab)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] ${
              leftPanelTab === tab ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'
            }`}
            title={label}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="p-2">
        <div className="flex items-center gap-2 px-2 py-1.5 bg-[#1e1e1e] rounded border border-[#333]">
          <Search size={14} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-gray-300 outline-none flex-1 placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-2">{renderContent()}</div>
    </div>
  );
}

import { Copy, Check, Maximize2, X } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useStore } from '../../store/useStore';
import {
  generateJSX,
  generateHTML,
  generateCSS,
  generateTailwind,
  generatePageJSX,
  generatePageHTML,
  generatePageCSS,
  generatePageTailwind,
} from '../../utils/codeGenerator';

const codeTabs = ['JSX', 'HTML', 'CSS', 'Tailwind'] as const;
type CodeTab = (typeof codeTabs)[number];

export function BottomPanel() {
  const { toggleBottomPanel, elements, selectedIds } = useStore();
  const [activeTab, setActiveTab] = useState<CodeTab>('JSX');
  const [copied, setCopied] = useState(false);

  const selectedElement = selectedIds.length > 0
    ? elements.find((el) => el.id === selectedIds[0])
    : null;

  const getCode = useCallback((): string => {
    if (selectedElement) {
      switch (activeTab) {
        case 'JSX':
          return generateJSX(selectedElement);
        case 'HTML':
          return generateHTML(selectedElement);
        case 'CSS':
          return generateCSS(selectedElement);
        case 'Tailwind':
          return generateTailwind(selectedElement);
      }
    }

    switch (activeTab) {
      case 'JSX':
        return generatePageJSX(elements);
      case 'HTML':
        return generatePageHTML(elements);
      case 'CSS':
        return generatePageCSS(elements);
      case 'Tailwind':
        return generatePageTailwind(elements);
    }
  }, [activeTab, selectedElement, elements]);

  const currentCode = getCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          <button
            onClick={handleCopy}
            className="p-1 text-gray-400 hover:text-white hover:bg-[#333] rounded flex items-center gap-1"
            title="Copy"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            {copied && <span className="text-xs text-green-400">Copied!</span>}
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
        <pre className="text-xs font-mono">
          <code className="text-green-400">{currentCode}</code>
        </pre>
      </div>
    </div>
  );
}

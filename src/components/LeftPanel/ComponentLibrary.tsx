import { Square, Type, Image } from 'lucide-react';

export type ComponentType = 'button' | 'card' | 'input' | 'text-heading' | 'image-placeholder';

interface LibraryItem {
  type: ComponentType;
  name: string;
  preview: React.ReactNode;
}

const libraryItems: LibraryItem[] = [
  {
    type: 'button',
    name: 'Button',
    preview: (
      <div className="flex items-center justify-center h-full">
        <div className="px-4 py-1.5 bg-blue-500 rounded-lg text-[11px] text-white font-medium">
          Button
        </div>
      </div>
    ),
  },
  {
    type: 'card',
    name: 'Card',
    preview: (
      <div className="flex items-center justify-center h-full">
        <div className="w-16 h-10 bg-[#1e1e1e] rounded-xl border border-[#333]" />
      </div>
    ),
  },
  {
    type: 'input',
    name: 'Input',
    preview: (
      <div className="flex items-center justify-center h-full">
        <div className="w-16 h-5 bg-[#1e1e1e] rounded-md border border-[#555]" />
      </div>
    ),
  },
  {
    type: 'text-heading',
    name: 'Text Heading',
    preview: (
      <div className="flex items-center justify-center h-full">
        <span className="text-white text-sm font-bold">Heading</span>
      </div>
    ),
  },
  {
    type: 'image-placeholder',
    name: 'Image Placeholder',
    preview: (
      <div className="flex items-center justify-center h-full">
        <div className="w-14 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
          <Image size={14} className="text-gray-400" />
        </div>
      </div>
    ),
  },
];

function getComponentIcon(type: ComponentType) {
  switch (type) {
    case 'button':
      return <Square size={14} />;
    case 'card':
      return <Square size={14} />;
    case 'input':
      return <Square size={14} />;
    case 'text-heading':
      return <Type size={14} />;
    case 'image-placeholder':
      return <Image size={14} />;
  }
}

export function ComponentLibrary() {
  const handleDragStart = (e: React.DragEvent, type: ComponentType) => {
    e.dataTransfer.setData('component-type', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="flex flex-col gap-2">
      {libraryItems.map((item) => (
        <div
          key={item.type}
          draggable={true}
          onDragStart={(e) => handleDragStart(e, item.type)}
          className="flex items-center gap-3 px-3 py-2 rounded border border-[#333] hover:border-[#555] bg-[#1e1e1e] cursor-grab active:cursor-grabbing transition-colors"
        >
          <div className="w-20 h-12 flex-shrink-0 rounded bg-[#2a2a2a] overflow-hidden">
            {item.preview}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="text-gray-400">{getComponentIcon(item.type)}</span>
            <span>{item.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

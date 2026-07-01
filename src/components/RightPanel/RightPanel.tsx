import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { TextElement } from '../../types';

function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-400">{label}</label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full bg-[#1e1e1e] border border-[#333] rounded px-2 py-1 text-xs text-white outline-none focus:border-blue-500"
      />
    </div>
  );
}

function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs text-gray-400 min-w-12">{label}</label>
      <div className="flex items-center gap-2 flex-1">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-6 h-6 rounded border border-[#333] cursor-pointer bg-transparent p-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-[#1e1e1e] border border-[#333] rounded px-2 py-1 text-xs text-white outline-none focus:border-blue-500"
        />
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <h3 className="text-xs uppercase text-gray-400 tracking-wide mb-2">{title}</h3>
  );
}

export function RightPanel() {
  const elements = useStore((s) => s.elements);
  const selectedIds = useStore((s) => s.selectedIds);
  const updateElement = useStore((s) => s.updateElement);

  const selectedElement = selectedIds.length > 0
    ? elements.find((el) => el.id === selectedIds[0])
    : null;

  if (!selectedElement) {
    return (
      <div className="w-64 bg-[#252525] border-l border-[#333] flex flex-col shrink-0">
        <div className="px-4 py-3 border-b border-[#333]">
          <h2 className="text-sm font-medium text-white">Properties</h2>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-sm">No element selected</p>
        </div>
      </div>
    );
  }

  const isTextElement = selectedElement.type === 'text';
  const textElement = isTextElement ? (selectedElement as TextElement) : null;

  return (
    <div className="w-64 bg-[#252525] border-l border-[#333] flex flex-col shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#333]">
        <h2 className="text-sm font-medium text-white">Properties</h2>
        <p className="text-xs text-gray-400 mt-0.5">{selectedElement.name}</p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Position & Size */}
        <div className="px-4 py-3 border-b border-[#333]">
          <SectionHeader title="Position & Size" />
          <div className="grid grid-cols-2 gap-2">
            <NumberInput
              label="X"
              value={Math.round(selectedElement.x)}
              onChange={(v) => updateElement(selectedElement.id, { x: v })}
            />
            <NumberInput
              label="Y"
              value={Math.round(selectedElement.y)}
              onChange={(v) => updateElement(selectedElement.id, { y: v })}
            />
            <NumberInput
              label="W"
              value={Math.round(selectedElement.width)}
              onChange={(v) => updateElement(selectedElement.id, { width: v })}
              min={1}
            />
            <NumberInput
              label="H"
              value={Math.round(selectedElement.height)}
              onChange={(v) => updateElement(selectedElement.id, { height: v })}
              min={1}
            />
          </div>
          <div className="mt-2">
            <NumberInput
              label="Rotation"
              value={Math.round(selectedElement.rotation)}
              onChange={(v) => updateElement(selectedElement.id, { rotation: v })}
              min={0}
              max={360}
            />
          </div>
        </div>

        {/* Fill */}
        <div className="px-4 py-3 border-b border-[#333]">
          <SectionHeader title="Fill" />
          <ColorInput
            label="Color"
            value={selectedElement.fill}
            onChange={(v) => updateElement(selectedElement.id, { fill: v })}
          />
        </div>

        {/* Stroke */}
        <div className="px-4 py-3 border-b border-[#333]">
          <SectionHeader title="Stroke" />
          <ColorInput
            label="Color"
            value={selectedElement.stroke}
            onChange={(v) => updateElement(selectedElement.id, { stroke: v })}
          />
          <div className="mt-2">
            <NumberInput
              label="Width"
              value={selectedElement.strokeWidth}
              onChange={(v) => updateElement(selectedElement.id, { strokeWidth: v })}
              min={0}
            />
          </div>
        </div>

        {/* Border Radius */}
        <div className="px-4 py-3 border-b border-[#333]">
          <SectionHeader title="Border Radius" />
          <NumberInput
            label="Radius"
            value={selectedElement.borderRadius}
            onChange={(v) => updateElement(selectedElement.id, { borderRadius: v })}
            min={0}
          />
        </div>

        {/* Opacity */}
        <div className="px-4 py-3 border-b border-[#333]">
          <SectionHeader title="Opacity" />
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(selectedElement.opacity * 100)}
              onChange={(e) =>
                updateElement(selectedElement.id, { opacity: Number(e.target.value) / 100 })
              }
              className="flex-1 accent-blue-500"
            />
            <span className="text-xs text-gray-300 min-w-8 text-right">
              {Math.round(selectedElement.opacity * 100)}%
            </span>
          </div>
        </div>

        {/* Text Properties */}
        {isTextElement && textElement && (
          <div className="px-4 py-3 border-b border-[#333]">
            <SectionHeader title="Text" />
            <div className="flex flex-col gap-2">
              {/* Font Family */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Font Family</label>
                <select
                  value={textElement.fontFamily}
                  onChange={(e) =>
                    updateElement(selectedElement.id, { fontFamily: e.target.value })
                  }
                  className="w-full bg-[#1e1e1e] border border-[#333] rounded px-2 py-1 text-xs text-white outline-none focus:border-blue-500"
                >
                  <option value="Inter">Inter</option>
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                  <option value="monospace">monospace</option>
                </select>
              </div>

              {/* Font Size */}
              <NumberInput
                label="Font Size"
                value={textElement.fontSize}
                onChange={(v) => updateElement(selectedElement.id, { fontSize: v })}
                min={1}
              />

              {/* Font Weight */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Font Weight</label>
                <select
                  value={textElement.fontWeight}
                  onChange={(e) =>
                    updateElement(selectedElement.id, { fontWeight: Number(e.target.value) })
                  }
                  className="w-full bg-[#1e1e1e] border border-[#333] rounded px-2 py-1 text-xs text-white outline-none focus:border-blue-500"
                >
                  <option value={100}>100 - Thin</option>
                  <option value={200}>200 - Extra Light</option>
                  <option value={300}>300 - Light</option>
                  <option value={400}>400 - Normal</option>
                  <option value={500}>500 - Medium</option>
                  <option value={600}>600 - Semi Bold</option>
                  <option value={700}>700 - Bold</option>
                  <option value={800}>800 - Extra Bold</option>
                  <option value={900}>900 - Black</option>
                </select>
              </div>

              {/* Text Color */}
              <ColorInput
                label="Color"
                value={textElement.textColor}
                onChange={(v) => updateElement(selectedElement.id, { textColor: v })}
              />

              {/* Text Alignment */}
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-400">Alignment</label>
                <div className="flex gap-1">
                  <button
                    onClick={() => updateElement(selectedElement.id, { textAlign: 'left' })}
                    className={`flex-1 flex items-center justify-center py-1.5 rounded border ${
                      textElement.textAlign === 'left'
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-[#1e1e1e] border-[#333] text-gray-300 hover:bg-[#333]'
                    }`}
                  >
                    <AlignLeft size={14} />
                  </button>
                  <button
                    onClick={() => updateElement(selectedElement.id, { textAlign: 'center' })}
                    className={`flex-1 flex items-center justify-center py-1.5 rounded border ${
                      textElement.textAlign === 'center'
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-[#1e1e1e] border-[#333] text-gray-300 hover:bg-[#333]'
                    }`}
                  >
                    <AlignCenter size={14} />
                  </button>
                  <button
                    onClick={() => updateElement(selectedElement.id, { textAlign: 'right' })}
                    className={`flex-1 flex items-center justify-center py-1.5 rounded border ${
                      textElement.textAlign === 'right'
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-[#1e1e1e] border-[#333] text-gray-300 hover:bg-[#333]'
                    }`}
                  >
                    <AlignRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

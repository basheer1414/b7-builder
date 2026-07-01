import { useState, useCallback } from 'react';
import {
  AlignStartHorizontal,
  AlignCenterHorizontal,
  AlignEndHorizontal,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  AlignHorizontalSpaceBetween,
  AlignVerticalSpaceBetween,
  ChevronDown,
  ChevronRight,
  Link,
  Unlink,
  Eye,
  EyeOff,
  Plus,
  RotateCw,
  ArrowRight,
  ArrowDown,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Download,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { TextElement } from '../../types';

/* ─── Compact Number Input (Figma-style) ─────────────────────────────── */
function NumInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  width,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  width?: string;
}) {
  return (
    <div className={`flex items-center gap-1 ${width || 'flex-1'}`}>
      <span className="text-[10px] text-[#999] select-none shrink-0">{label}</span>
      <div className="relative flex-1">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-[#1a1a1a] text-[11px] text-[#ccc] text-right px-1.5 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && (
          <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] text-[#666] pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─── Section Wrapper with Collapse ──────────────────────────────────── */
function Section({
  title,
  children,
  defaultOpen = true,
  actions,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  actions?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#333]">
      <div
        className="flex items-center justify-between px-3 py-[6px] cursor-pointer hover:bg-[#333]/30"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-1">
          {open ? (
            <ChevronDown size={10} className="text-[#999]" />
          ) : (
            <ChevronRight size={10} className="text-[#999]" />
          )}
          <span className="text-[11px] text-[#ccc] font-medium select-none">{title}</span>
        </div>
        {actions && (
          <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
            {actions}
          </div>
        )}
      </div>
      {open && <div className="px-3 pb-2">{children}</div>}
    </div>
  );
}

/* ─── Color Swatch + Hex + Opacity ───────────────────────────────────── */
function ColorSwatch({
  color,
  opacity,
  visible,
  onColorChange,
  onOpacityChange,
  onVisibilityToggle,
}: {
  color: string;
  opacity: number;
  visible: boolean;
  onColorChange: (c: string) => void;
  onOpacityChange?: (o: number) => void;
  onVisibilityToggle?: () => void;
}) {
  return (
    <div className="flex items-center gap-1.5 group">
      {onVisibilityToggle && (
        <button
          onClick={onVisibilityToggle}
          className="w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {visible ? (
            <Eye size={10} className="text-[#999]" />
          ) : (
            <EyeOff size={10} className="text-[#666]" />
          )}
        </button>
      )}
      <label className="relative w-5 h-5 rounded-[3px] border border-[#444] cursor-pointer shrink-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundColor: color, opacity: opacity }}
        />
        <input
          type="color"
          value={color}
          onChange={(e) => onColorChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
        />
      </label>
      <input
        type="text"
        value={color.replace('#', '').toUpperCase()}
        onChange={(e) => {
          const val = e.target.value.replace('#', '');
          if (/^[0-9A-Fa-f]{0,6}$/.test(val)) {
            if (val.length === 6) onColorChange('#' + val);
          }
        }}
        className="flex-1 bg-[#1a1a1a] text-[11px] text-[#ccc] px-1.5 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none font-mono min-w-0"
        maxLength={6}
      />
      {onOpacityChange && (
        <input
          type="number"
          min={0}
          max={100}
          value={Math.round(opacity * 100)}
          onChange={(e) => onOpacityChange(Number(e.target.value) / 100)}
          className="w-10 bg-[#1a1a1a] text-[11px] text-[#ccc] text-right px-1 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      )}
    </div>
  );
}

/* ─── Small Icon Button ──────────────────────────────────────────────── */
function IconBtn({
  children,
  active,
  onClick,
  title,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`w-6 h-6 flex items-center justify-center rounded-[3px] transition-colors ${
        active
          ? 'bg-[#0d99ff]/20 text-[#0d99ff]'
          : 'text-[#999] hover:bg-[#3a3a3a] hover:text-[#ccc]'
      }`}
    >
      {children}
    </button>
  );
}

/* ─── Main Right Panel ───────────────────────────────────────────────── */
export function RightPanel() {
  const elements = useStore((s) => s.elements);
  const selectedIds = useStore((s) => s.selectedIds);
  const updateElement = useStore((s) => s.updateElement);
  const [aspectLocked, setAspectLocked] = useState(false);
  const [radiusLinked, setRadiusLinked] = useState(true);
  const [strokePosition, setStrokePosition] = useState<'inside' | 'center' | 'outside'>('center');
  const [blendMode, setBlendMode] = useState('normal');
  const [exportFormat, setExportFormat] = useState('PNG');
  const [exportScale, setExportScale] = useState(1);

  const selectedElement = selectedIds.length > 0
    ? elements.find((el) => el.id === selectedIds[0])
    : null;

  const isTextElement = selectedElement?.type === 'text';
  const textEl = isTextElement ? (selectedElement as TextElement) : null;

  const update = useCallback(
    (updates: Record<string, unknown>) => {
      if (selectedElement) updateElement(selectedElement.id, updates);
    },
    [selectedElement, updateElement]
  );

  /* Empty state */
  if (!selectedElement) {
    return (
      <div className="w-[280px] bg-[#2c2c2c] border-l border-[#333] flex flex-col shrink-0">
        <div className="px-3 py-2 border-b border-[#333]">
          <span className="text-[11px] text-[#999]">Design</span>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <span className="text-[11px] text-[#666]">Select a layer to see its properties</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[280px] bg-[#2c2c2c] border-l border-[#333] flex flex-col shrink-0 select-none">
      {/* Header */}
      <div className="px-3 py-2 border-b border-[#333] flex items-center justify-between">
        <span className="text-[11px] text-[#999]">Design</span>
        <span className="text-[10px] text-[#666] truncate max-w-[120px]">{selectedElement.name}</span>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:bg-[#444] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">

        {/* ─── Alignment Tools ────────────────────────────────────── */}
        <div className="px-3 py-2 border-b border-[#333]">
          <div className="flex items-center gap-0.5">
            <IconBtn title="Align left"><AlignStartHorizontal size={12} /></IconBtn>
            <IconBtn title="Align center H"><AlignCenterHorizontal size={12} /></IconBtn>
            <IconBtn title="Align right"><AlignEndHorizontal size={12} /></IconBtn>
            <IconBtn title="Align top"><AlignStartVertical size={12} /></IconBtn>
            <IconBtn title="Align center V"><AlignCenterVertical size={12} /></IconBtn>
            <IconBtn title="Align bottom"><AlignEndVertical size={12} /></IconBtn>
            <div className="w-px h-4 bg-[#444] mx-1" />
            <IconBtn title="Distribute horizontal"><AlignHorizontalSpaceBetween size={12} /></IconBtn>
            <IconBtn title="Distribute vertical"><AlignVerticalSpaceBetween size={12} /></IconBtn>
          </div>
        </div>

        {/* ─── Position & Size ────────────────────────────────────── */}
        <Section title="Position & Size">
          <div className="flex flex-col gap-1.5">
            {/* X / Y row */}
            <div className="flex items-center gap-2">
              <NumInput label="X" value={Math.round(selectedElement.x)} onChange={(v) => update({ x: v })} />
              <NumInput label="Y" value={Math.round(selectedElement.y)} onChange={(v) => update({ y: v })} />
            </div>
            {/* W / H row with lock */}
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-2 flex-1">
                <NumInput
                  label="W"
                  value={Math.round(selectedElement.width)}
                  onChange={(v) => {
                    if (aspectLocked && selectedElement.width > 0) {
                      const ratio = selectedElement.height / selectedElement.width;
                      update({ width: v, height: Math.round(v * ratio) });
                    } else {
                      update({ width: v });
                    }
                  }}
                  min={1}
                />
                <NumInput
                  label="H"
                  value={Math.round(selectedElement.height)}
                  onChange={(v) => {
                    if (aspectLocked && selectedElement.height > 0) {
                      const ratio = selectedElement.width / selectedElement.height;
                      update({ height: v, width: Math.round(v * ratio) });
                    } else {
                      update({ height: v });
                    }
                  }}
                  min={1}
                />
              </div>
              <button
                onClick={() => setAspectLocked(!aspectLocked)}
                className="w-5 h-5 flex items-center justify-center text-[#999] hover:text-[#ccc]"
                title={aspectLocked ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
              >
                {aspectLocked ? <Link size={10} /> : <Unlink size={10} />}
              </button>
            </div>
            {/* Rotation */}
            <div className="flex items-center gap-2">
              <NumInput
                label=""
                value={Math.round(selectedElement.rotation)}
                onChange={(v) => update({ rotation: v })}
                min={-360}
                max={360}
                suffix="°"
                width="w-20"
              />
              <RotateCw size={10} className="text-[#666]" />
            </div>
          </div>
        </Section>

        {/* ─── Auto Layout (display-only) ─────────────────────────── */}
        <Section title="Auto layout" defaultOpen={false}>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-[#999]">Direction</span>
              <IconBtn active><ArrowRight size={11} /></IconBtn>
              <IconBtn><ArrowDown size={11} /></IconBtn>
            </div>
            <div className="flex items-center gap-2">
              <NumInput label="Gap" value={0} onChange={() => {}} min={0} />
              <NumInput label="Pad" value={0} onChange={() => {}} min={0} />
            </div>
            <div className="grid grid-cols-3 gap-px w-[54px] h-[54px] bg-[#333] rounded-[3px] p-[1px]">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={`bg-[#2c2c2c] rounded-[1px] ${i === 4 ? 'bg-[#0d99ff]/30' : ''}`} />
              ))}
            </div>
          </div>
        </Section>

        {/* ─── Fill ───────────────────────────────────────────────── */}
        <Section
          title="Fill"
          actions={
            <button className="w-4 h-4 flex items-center justify-center text-[#999] hover:text-[#ccc]">
              <Plus size={10} />
            </button>
          }
        >
          <ColorSwatch
            color={selectedElement.fill || '#000000'}
            opacity={selectedElement.opacity}
            visible={true}
            onColorChange={(c) => update({ fill: c })}
            onOpacityChange={(o) => update({ opacity: o })}
            onVisibilityToggle={() => {}}
          />
        </Section>

        {/* ─── Stroke ─────────────────────────────────────────────── */}
        <Section
          title="Stroke"
          actions={
            <button className="w-4 h-4 flex items-center justify-center text-[#999] hover:text-[#ccc]">
              <Plus size={10} />
            </button>
          }
        >
          <div className="flex flex-col gap-1.5">
            <ColorSwatch
              color={selectedElement.stroke || '#000000'}
              opacity={1}
              visible={true}
              onColorChange={(c) => update({ stroke: c })}
              onVisibilityToggle={() => {}}
            />
            <div className="flex items-center gap-2">
              <NumInput
                label="W"
                value={selectedElement.strokeWidth}
                onChange={(v) => update({ strokeWidth: v })}
                min={0}
                width="w-16"
              />
              <select
                value={strokePosition}
                onChange={(e) => setStrokePosition(e.target.value as 'inside' | 'center' | 'outside')}
                className="flex-1 bg-[#1a1a1a] text-[10px] text-[#ccc] px-1 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
              >
                <option value="inside">Inside</option>
                <option value="center">Center</option>
                <option value="outside">Outside</option>
              </select>
            </div>
          </div>
        </Section>

        {/* ─── Border Radius ──────────────────────────────────────── */}
        <Section title="Border radius">
          <div className="flex items-center gap-1">
            <NumInput
              label=""
              value={selectedElement.borderRadius}
              onChange={(v) => update({ borderRadius: v })}
              min={0}
            />
            <button
              onClick={() => setRadiusLinked(!radiusLinked)}
              className="w-5 h-5 flex items-center justify-center text-[#999] hover:text-[#ccc]"
              title={radiusLinked ? 'Independent corners' : 'Link corners'}
            >
              {radiusLinked ? <Link size={10} /> : <Unlink size={10} />}
            </button>
          </div>
        </Section>

        {/* ─── Effects ────────────────────────────────────────────── */}
        <Section
          title="Effects"
          defaultOpen={false}
          actions={
            <button className="w-4 h-4 flex items-center justify-center text-[#999] hover:text-[#ccc]">
              <Plus size={10} />
            </button>
          }
        >
          <div className="text-[10px] text-[#666] py-1">No effects applied</div>
        </Section>

        {/* ─── Typography (text only) ─────────────────────────────── */}
        {isTextElement && textEl && (
          <Section title="Typography">
            <div className="flex flex-col gap-1.5">
              {/* Font family */}
              <select
                value={textEl.fontFamily}
                onChange={(e) => update({ fontFamily: e.target.value })}
                className="w-full bg-[#1a1a1a] text-[11px] text-[#ccc] px-1.5 py-[4px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
              >
                <option value="Inter">Inter</option>
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Georgia">Georgia</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Courier New">Courier New</option>
                <option value="Roboto">Roboto</option>
                <option value="Open Sans">Open Sans</option>
                <option value="Montserrat">Montserrat</option>
              </select>
              {/* Weight + Size row */}
              <div className="flex items-center gap-2">
                <select
                  value={textEl.fontWeight}
                  onChange={(e) => update({ fontWeight: Number(e.target.value) })}
                  className="flex-1 bg-[#1a1a1a] text-[10px] text-[#ccc] px-1 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
                >
                  <option value={100}>Thin</option>
                  <option value={200}>Extra Light</option>
                  <option value={300}>Light</option>
                  <option value={400}>Regular</option>
                  <option value={500}>Medium</option>
                  <option value={600}>Semi Bold</option>
                  <option value={700}>Bold</option>
                  <option value={800}>Extra Bold</option>
                  <option value={900}>Black</option>
                </select>
                <NumInput
                  label=""
                  value={textEl.fontSize}
                  onChange={(v) => update({ fontSize: v })}
                  min={1}
                  width="w-14"
                />
              </div>
              {/* Line height + Letter spacing */}
              <div className="flex items-center gap-2">
                <NumInput label="LH" value={Math.round(textEl.fontSize * 1.5)} onChange={() => {}} width="w-16" />
                <NumInput label="LS" value={0} onChange={() => {}} width="w-16" />
              </div>
              {/* Alignment + Decoration */}
              <div className="flex items-center gap-0.5">
                <IconBtn active={textEl.textAlign === 'left'} onClick={() => update({ textAlign: 'left' })}>
                  <AlignLeft size={11} />
                </IconBtn>
                <IconBtn active={textEl.textAlign === 'center'} onClick={() => update({ textAlign: 'center' })}>
                  <AlignCenter size={11} />
                </IconBtn>
                <IconBtn active={textEl.textAlign === 'right'} onClick={() => update({ textAlign: 'right' })}>
                  <AlignRight size={11} />
                </IconBtn>
                <div className="w-px h-4 bg-[#444] mx-0.5" />
                <IconBtn><Bold size={11} /></IconBtn>
                <IconBtn><Italic size={11} /></IconBtn>
                <IconBtn><Underline size={11} /></IconBtn>
                <IconBtn><Strikethrough size={11} /></IconBtn>
              </div>
              {/* Text color */}
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-[#999]">Color</span>
                <ColorSwatch
                  color={textEl.textColor || '#ffffff'}
                  opacity={1}
                  visible={true}
                  onColorChange={(c) => update({ textColor: c })}
                />
              </div>
            </div>
          </Section>
        )}

        {/* ─── Opacity & Blend ────────────────────────────────────── */}
        <Section title="Opacity & Blend">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(selectedElement.opacity * 100)}
                onChange={(e) => update({ opacity: Number(e.target.value) / 100 })}
                className="flex-1 h-[3px] appearance-none bg-[#444] rounded-full accent-[#0d99ff] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[10px] [&::-webkit-slider-thumb]:h-[10px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-none [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <span className="text-[10px] text-[#ccc] w-7 text-right font-mono">
                {Math.round(selectedElement.opacity * 100)}%
              </span>
            </div>
            <select
              value={blendMode}
              onChange={(e) => setBlendMode(e.target.value)}
              className="w-full bg-[#1a1a1a] text-[10px] text-[#ccc] px-1.5 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
            >
              <option value="normal">Pass through</option>
              <option value="multiply">Multiply</option>
              <option value="screen">Screen</option>
              <option value="overlay">Overlay</option>
              <option value="darken">Darken</option>
              <option value="lighten">Lighten</option>
              <option value="color-dodge">Color Dodge</option>
              <option value="color-burn">Color Burn</option>
              <option value="hard-light">Hard Light</option>
              <option value="soft-light">Soft Light</option>
              <option value="difference">Difference</option>
              <option value="exclusion">Exclusion</option>
              <option value="hue">Hue</option>
              <option value="saturation">Saturation</option>
              <option value="color">Color</option>
              <option value="luminosity">Luminosity</option>
            </select>
          </div>
        </Section>

        {/* ─── Export ─────────────────────────────────────────────── */}
        <Section title="Export" defaultOpen={false}>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <select
                value={exportScale}
                onChange={(e) => setExportScale(Number(e.target.value))}
                className="w-14 bg-[#1a1a1a] text-[10px] text-[#ccc] px-1 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={2}>2x</option>
                <option value={3}>3x</option>
                <option value={4}>4x</option>
              </select>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="flex-1 bg-[#1a1a1a] text-[10px] text-[#ccc] px-1 py-[3px] rounded-[3px] border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none"
              >
                <option value="PNG">PNG</option>
                <option value="JPG">JPG</option>
                <option value="SVG">SVG</option>
                <option value="PDF">PDF</option>
              </select>
              <button className="flex items-center gap-1 bg-[#0d99ff] text-white text-[10px] px-2 py-[4px] rounded-[3px] hover:bg-[#0b85e0] transition-colors">
                <Download size={10} />
                <span>Export</span>
              </button>
            </div>
          </div>
        </Section>

      </div>
    </div>
  );
}

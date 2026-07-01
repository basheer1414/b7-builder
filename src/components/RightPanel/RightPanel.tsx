import { useState, useCallback } from 'react';
import {
  AlignStartHorizontal,
  AlignCenterHorizontal,
  AlignEndHorizontal,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  Link,
  Unlink,
  Eye,
  EyeOff,
  Plus,
  RotateCw,
  ArrowRight,
  ArrowDown,
  LayoutGrid,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Download,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { TextElement } from '../../types';

/* ================================================================
   FIGMA-EXACT RIGHT PANEL - 241px width, 11px text, 24px inputs
   ================================================================ */

/* --- Compact Input (24px height, 11px text) --- */
function FInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  className = '',
}: {
  label?: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center h-6 bg-[#1e1e1e] rounded border border-transparent hover:border-[#444] focus-within:border-[#0d99ff] ${className}`}>
      {label && (
        <span className="text-[11px] text-[#777] pl-[6px] pr-[2px] select-none shrink-0">{label}</span>
      )}
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-full bg-transparent text-[11px] text-[#eee] text-right pr-[6px] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      {suffix && (
        <span className="text-[11px] text-[#666] pr-[6px] shrink-0 pointer-events-none">{suffix}</span>
      )}
    </div>
  );
}

/* --- Section divider (1px #2c2c2c) --- */
function Divider() {
  return <div className="h-px bg-[#2c2c2c]" />;
}

/* --- Collapsible Section --- */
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
    <>
      <Divider />
      <div className="py-2">
        <div
          className="flex items-center justify-between px-3 h-6 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <div className="flex items-center gap-[6px]">
            {open ? (
              <ChevronDown size={10} className="text-[#999]" />
            ) : (
              <ChevronRight size={10} className="text-[#999]" />
            )}
            <span className="text-[11px] text-[#eee] select-none">{title}</span>
          </div>
          {actions && (
            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
              {actions}
            </div>
          )}
        </div>
        {open && <div className="px-3 pt-2">{children}</div>}
      </div>
    </>
  );
}

/* --- Tiny icon button (24x24) --- */
function IBtn({
  children,
  active,
  onClick,
  title,
  size = 24,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  size?: number;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{ width: size, height: size }}
      className={`flex items-center justify-center rounded transition-colors ${
        active
          ? 'bg-[#0d99ff]/20 text-[#0d99ff]'
          : 'text-[#999] hover:bg-[#383838] hover:text-[#ddd]'
      }`}
    >
      {children}
    </button>
  );
}

/* --- Color row: swatch + hex + opacity --- */
function ColorRow({
  color,
  opacity = 1,
  visible = true,
  onColorChange,
  onOpacityChange,
  onVisibilityToggle,
}: {
  color: string;
  opacity?: number;
  visible?: boolean;
  onColorChange: (c: string) => void;
  onOpacityChange?: (o: number) => void;
  onVisibilityToggle?: () => void;
}) {
  return (
    <div className="flex items-center gap-[6px] group h-6">
      {onVisibilityToggle && (
        <button
          onClick={onVisibilityToggle}
          className="w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
        >
          {visible ? <Eye size={10} className="text-[#999]" /> : <EyeOff size={10} className="text-[#666]" />}
        </button>
      )}
      <label className="relative w-4 h-4 rounded-[3px] border border-[#555] cursor-pointer shrink-0 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundColor: color, opacity }} />
        <input
          type="color"
          value={color}
          onChange={(e) => onColorChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
        />
      </label>
      <div className="flex-1 flex items-center h-6 bg-[#1e1e1e] rounded border border-transparent hover:border-[#444] focus-within:border-[#0d99ff]">
        <input
          type="text"
          value={color.replace('#', '').toUpperCase()}
          onChange={(e) => {
            const val = e.target.value.replace('#', '');
            if (/^[0-9A-Fa-f]{0,6}$/.test(val) && val.length === 6) {
              onColorChange('#' + val);
            }
          }}
          className="flex-1 bg-transparent text-[11px] text-[#eee] px-[6px] outline-none font-mono min-w-0"
          maxLength={6}
        />
      </div>
      {onOpacityChange && (
        <div className="flex items-center h-6 w-[42px] bg-[#1e1e1e] rounded border border-transparent hover:border-[#444] focus-within:border-[#0d99ff]">
          <input
            type="number"
            min={0}
            max={100}
            value={Math.round(opacity * 100)}
            onChange={(e) => onOpacityChange(Number(e.target.value) / 100)}
            className="w-full h-full bg-transparent text-[11px] text-[#eee] text-right pr-[6px] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
        </div>
      )}
    </div>
  );
}

/* ================================================================
   MAIN PANEL
   ================================================================ */
export function RightPanel() {
  const elements = useStore((s) => s.elements);
  const selectedIds = useStore((s) => s.selectedIds);
  const updateElement = useStore((s) => s.updateElement);

  const [aspectLocked, setAspectLocked] = useState(false);
  const [strokePosition, setStrokePosition] = useState<'inside' | 'center' | 'outside'>('inside');
  const [exportFormat, setExportFormat] = useState('PNG');
  const [exportScale, setExportScale] = useState('1x');

  const selectedElement = selectedIds.length > 0
    ? elements.find((el) => el.id === selectedIds[0])
    : null;

  const isText = selectedElement?.type === 'text';
  const textEl = isText ? (selectedElement as TextElement) : null;

  const update = useCallback(
    (updates: Record<string, unknown>) => {
      if (selectedElement) updateElement(selectedElement.id, updates);
    },
    [selectedElement, updateElement]
  );

  /* --- Empty / no selection state --- */
  if (!selectedElement) {
    return (
      <div className="w-[241px] bg-[#252525] border-l border-[#2c2c2c] flex flex-col shrink-0">
        {/* Tabs */}
        <div className="h-[33px] flex items-center border-b border-[#2c2c2c] px-3 gap-3">
          <span className="text-[11px] text-[#eee] font-medium">Design</span>
          <span className="text-[11px] text-[#666]">Prototype</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <span className="text-[11px] text-[#666] text-center">Select a layer to inspect its properties</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[241px] bg-[#252525] border-l border-[#2c2c2c] flex flex-col shrink-0 select-none text-[11px]">
      {/* Tab header */}
      <div className="h-[33px] flex items-center border-b border-[#2c2c2c] px-3 gap-3 shrink-0">
        <span className="text-[11px] text-[#eee] font-medium">Design</span>
        <span className="text-[11px] text-[#666] cursor-pointer hover:text-[#999]">Prototype</span>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:bg-[#444] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">

        {/* ─── ALIGNMENT ROW ───────────────────────────── */}
        <div className="flex items-center px-2 py-[6px] gap-0">
          <IBtn title="Align left"><AlignStartHorizontal size={13} /></IBtn>
          <IBtn title="Align center"><AlignCenterHorizontal size={13} /></IBtn>
          <IBtn title="Align right"><AlignEndHorizontal size={13} /></IBtn>
          <div className="w-px h-[14px] bg-[#3a3a3a] mx-[2px]" />
          <IBtn title="Align top"><AlignStartVertical size={13} /></IBtn>
          <IBtn title="Align middle"><AlignCenterVertical size={13} /></IBtn>
          <IBtn title="Align bottom"><AlignEndVertical size={13} /></IBtn>
          <div className="w-px h-[14px] bg-[#3a3a3a] mx-[2px]" />
          <IBtn title="Tidy up"><LayoutGrid size={13} /></IBtn>
        </div>

        <Divider />

        {/* ─── POSITION / SIZE ─────────────────────────── */}
        <div className="px-3 py-2 flex flex-col gap-[6px]">
          {/* X / Y row */}
          <div className="flex gap-[6px]">
            <FInput label="X" value={Math.round(selectedElement.x)} onChange={(v) => update({ x: v })} className="flex-1" />
            <FInput label="Y" value={Math.round(selectedElement.y)} onChange={(v) => update({ y: v })} className="flex-1" />
          </div>
          {/* W / H row + aspect lock */}
          <div className="flex gap-[6px] items-center">
            <FInput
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
              className="flex-1"
            />
            <FInput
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
              className="flex-1"
            />
            <button
              onClick={() => setAspectLocked(!aspectLocked)}
              className={`w-5 h-5 flex items-center justify-center rounded shrink-0 ${
                aspectLocked ? 'text-[#0d99ff]' : 'text-[#666] hover:text-[#999]'
              }`}
              title={aspectLocked ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
            >
              {aspectLocked ? <Link size={11} /> : <Unlink size={11} />}
            </button>
          </div>
          {/* Rotation row */}
          <div className="flex gap-[6px] items-center">
            <div className="flex items-center gap-[4px]">
              <RotateCw size={11} className="text-[#777] shrink-0" />
              <FInput
                value={Math.round(selectedElement.rotation)}
                onChange={(v) => update({ rotation: v })}
                min={-360}
                max={360}
                suffix="°"
                className="w-[72px]"
              />
            </div>
            {/* Corner radius */}
            <div className="flex items-center gap-[4px] ml-auto">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="shrink-0">
                <path d="M1 10V4C1 2.34315 2.34315 1 4 1H10" stroke="#777" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <FInput
                value={selectedElement.borderRadius}
                onChange={(v) => update({ borderRadius: v })}
                min={0}
                className="w-[52px]"
              />
            </div>
          </div>
        </div>

        {/* ─── AUTO LAYOUT ─────────────────────────────── */}
        <Section title="Auto layout" defaultOpen={false} actions={
          <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
            <Plus size={11} />
          </button>
        }>
          <div className="flex flex-col gap-2">
            {/* Direction */}
            <div className="flex items-center gap-1">
              <IBtn active title="Horizontal"><ArrowRight size={12} /></IBtn>
              <IBtn title="Vertical"><ArrowDown size={12} /></IBtn>
              <IBtn title="Wrap"><LayoutGrid size={12} /></IBtn>
            </div>
            {/* Gap / Padding */}
            <div className="flex gap-[6px]">
              <FInput label="Gap" value={0} onChange={() => {}} min={0} className="flex-1" />
              <FInput label="Pad" value={0} onChange={() => {}} min={0} className="flex-1" />
            </div>
            {/* 3x3 alignment grid */}
            <div className="flex items-center gap-2">
              <div className="grid grid-cols-3 gap-[3px] p-[3px]">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-[6px] h-[6px] rounded-full ${
                      i === 0 ? 'bg-[#0d99ff]' : 'bg-[#555] hover:bg-[#888] cursor-pointer'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-[#999]">Top left</span>
            </div>
          </div>
        </Section>

        {/* ─── FILL ────────────────────────────────────── */}
        <Section
          title="Fill"
          actions={
            <>
              <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
                <Eye size={11} />
              </button>
              <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
                <Plus size={11} />
              </button>
            </>
          }
        >
          <ColorRow
            color={selectedElement.fill || '#000000'}
            opacity={selectedElement.opacity}
            onColorChange={(c) => update({ fill: c })}
            onOpacityChange={(o) => update({ opacity: o })}
            onVisibilityToggle={() => {}}
            visible={true}
          />
        </Section>

        {/* ─── STROKE ──────────────────────────────────── */}
        <Section
          title="Stroke"
          actions={
            <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
              <Plus size={11} />
            </button>
          }
        >
          <div className="flex flex-col gap-[6px]">
            <ColorRow
              color={selectedElement.stroke || '#000000'}
              opacity={1}
              onColorChange={(c) => update({ stroke: c })}
              onVisibilityToggle={() => {}}
              visible={true}
            />
            <div className="flex gap-[6px]">
              <FInput
                value={selectedElement.strokeWidth}
                onChange={(v) => update({ strokeWidth: v })}
                min={0}
                className="w-[56px]"
              />
              <select
                value={strokePosition}
                onChange={(e) => setStrokePosition(e.target.value as 'inside' | 'center' | 'outside')}
                className="flex-1 h-6 bg-[#1e1e1e] text-[11px] text-[#eee] px-[6px] rounded border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none cursor-pointer"
              >
                <option value="inside">Inside</option>
                <option value="center">Center</option>
                <option value="outside">Outside</option>
              </select>
            </div>
          </div>
        </Section>

        {/* ─── TEXT PROPERTIES (only for text) ─────────── */}
        {isText && textEl && (
          <Section title="Text">
            <div className="flex flex-col gap-[6px]">
              {/* Font family */}
              <select
                value={textEl.fontFamily}
                onChange={(e) => update({ fontFamily: e.target.value })}
                className="w-full h-6 bg-[#1e1e1e] text-[11px] text-[#eee] px-[6px] rounded border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none cursor-pointer"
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
              {/* Weight + Size */}
              <div className="flex gap-[6px]">
                <select
                  value={textEl.fontWeight}
                  onChange={(e) => update({ fontWeight: Number(e.target.value) })}
                  className="flex-1 h-6 bg-[#1e1e1e] text-[11px] text-[#eee] px-[6px] rounded border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none cursor-pointer"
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
                <FInput
                  value={textEl.fontSize}
                  onChange={(v) => update({ fontSize: v })}
                  min={1}
                  className="w-[52px]"
                />
              </div>
              {/* Line height + Letter spacing */}
              <div className="flex gap-[6px]">
                <FInput label="LH" value={Math.round(textEl.fontSize * 1.5)} onChange={() => {}} className="flex-1" />
                <FInput label="LS" value={0} onChange={() => {}} className="flex-1" />
              </div>
              {/* Paragraph spacing + indent */}
              <div className="flex gap-[6px]">
                <FInput label="PS" value={0} onChange={() => {}} className="flex-1" />
                <FInput label="PI" value={0} onChange={() => {}} className="flex-1" />
              </div>
              {/* Alignment + decoration */}
              <div className="flex items-center gap-0">
                <IBtn active={textEl.textAlign === 'left'} onClick={() => update({ textAlign: 'left' })} title="Left"><AlignLeft size={12} /></IBtn>
                <IBtn active={textEl.textAlign === 'center'} onClick={() => update({ textAlign: 'center' })} title="Center"><AlignCenter size={12} /></IBtn>
                <IBtn active={textEl.textAlign === 'right'} onClick={() => update({ textAlign: 'right' })} title="Right"><AlignRight size={12} /></IBtn>
                <IBtn title="Justify"><AlignJustify size={12} /></IBtn>
                <div className="w-px h-[14px] bg-[#3a3a3a] mx-[2px]" />
                <IBtn title="Bold"><Bold size={12} /></IBtn>
                <IBtn title="Italic"><Italic size={12} /></IBtn>
                <IBtn title="Underline"><Underline size={12} /></IBtn>
                <IBtn title="Strikethrough"><Strikethrough size={12} /></IBtn>
              </div>
              {/* Text color */}
              <ColorRow
                color={textEl.textColor || '#ffffff'}
                opacity={1}
                onColorChange={(c) => update({ textColor: c })}
              />
            </div>
          </Section>
        )}

        {/* ─── EFFECTS ─────────────────────────────────── */}
        <Section
          title="Effects"
          defaultOpen={false}
          actions={
            <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
              <Plus size={11} />
            </button>
          }
        >
          <div className="text-[11px] text-[#666] py-[2px]">No effects</div>
        </Section>

        {/* ─── EXPORT ──────────────────────────────────── */}
        <Section
          title="Export"
          defaultOpen={false}
          actions={
            <button className="w-[14px] h-[14px] flex items-center justify-center text-[#999] hover:text-[#eee]">
              <Plus size={11} />
            </button>
          }
        >
          <div className="flex flex-col gap-[6px]">
            <div className="flex gap-[6px]">
              <select
                value={exportScale}
                onChange={(e) => setExportScale(e.target.value)}
                className="w-[48px] h-6 bg-[#1e1e1e] text-[11px] text-[#eee] px-[6px] rounded border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none cursor-pointer"
              >
                <option value="0.5x">0.5x</option>
                <option value="1x">1x</option>
                <option value="2x">2x</option>
                <option value="3x">3x</option>
                <option value="4x">4x</option>
              </select>
              <div className="flex-1 h-6 bg-[#1e1e1e] rounded border border-transparent hover:border-[#444] flex items-center px-[6px]">
                <input
                  type="text"
                  placeholder="suffix"
                  className="w-full bg-transparent text-[11px] text-[#eee] outline-none"
                />
              </div>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-[52px] h-6 bg-[#1e1e1e] text-[11px] text-[#eee] px-[6px] rounded border border-transparent hover:border-[#444] focus:border-[#0d99ff] outline-none cursor-pointer"
              >
                <option value="PNG">PNG</option>
                <option value="JPG">JPG</option>
                <option value="SVG">SVG</option>
                <option value="PDF">PDF</option>
              </select>
            </div>
            <button className="w-full h-6 bg-[#0d99ff] text-white text-[11px] rounded hover:bg-[#0b85e0] transition-colors flex items-center justify-center gap-1">
              <Download size={11} />
              Export
            </button>
          </div>
        </Section>

      </div>
    </div>
  );
}

import { useRef, useCallback, useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { CanvasElementComponent } from './CanvasElement';
import { SelectionBox } from './SelectionBox';
import type { DesignElement, ElementType, ResizeHandle } from '../../types';
import type { ComponentType } from '../LeftPanel/ComponentLibrary';

function generateId(): string {
  return `el_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function getDefaultElement(type: ElementType, x: number, y: number, width: number, height: number): DesignElement {
  const base = {
    id: generateId(),
    type,
    x,
    y,
    width: Math.abs(width),
    height: Math.abs(height),
    rotation: 0,
    fill: type === 'frame' ? 'transparent' : type === 'text' ? 'transparent' : '#4a90d9',
    stroke: type === 'frame' ? '#666' : '#000',
    strokeWidth: type === 'frame' ? 2 : 0,
    opacity: 1,
    borderRadius: 0,
    locked: false,
    visible: true,
    name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${Date.now() % 1000}`,
  };

  if (type === 'text') {
    return {
      ...base,
      type: 'text' as const,
      text: 'Text',
      fontFamily: 'sans-serif',
      fontSize: 16,
      fontWeight: 400,
      textAlign: 'left' as const,
      textColor: '#000',
    };
  }

  if (type === 'frame') {
    return {
      ...base,
      type: 'frame' as const,
      children: [],
    };
  }

  return base;
}

function getComponentPreset(componentType: ComponentType, x: number, y: number): DesignElement {
  const id = generateId();
  switch (componentType) {
    case 'button':
      return {
        id,
        type: 'rectangle',
        x,
        y,
        width: 120,
        height: 40,
        rotation: 0,
        fill: '#3b82f6',
        stroke: '#000',
        strokeWidth: 0,
        opacity: 1,
        borderRadius: 8,
        locked: false,
        visible: true,
        name: 'Button',
      };
    case 'card':
      return {
        id,
        type: 'rectangle',
        x,
        y,
        width: 300,
        height: 200,
        rotation: 0,
        fill: '#1e1e1e',
        stroke: '#333',
        strokeWidth: 1,
        opacity: 1,
        borderRadius: 12,
        locked: false,
        visible: true,
        name: 'Card',
      };
    case 'input':
      return {
        id,
        type: 'rectangle',
        x,
        y,
        width: 240,
        height: 40,
        rotation: 0,
        fill: '#1e1e1e',
        stroke: '#555',
        strokeWidth: 1,
        opacity: 1,
        borderRadius: 6,
        locked: false,
        visible: true,
        name: 'Input',
      };
    case 'text-heading':
      return {
        id,
        type: 'text',
        x,
        y,
        width: 200,
        height: 40,
        rotation: 0,
        fill: 'transparent',
        stroke: '#000',
        strokeWidth: 0,
        opacity: 1,
        borderRadius: 0,
        locked: false,
        visible: true,
        name: 'Heading',
        text: 'Heading',
        fontFamily: 'sans-serif',
        fontSize: 24,
        fontWeight: 700,
        textAlign: 'left',
        textColor: '#ffffff',
      };
    case 'image-placeholder':
      return {
        id,
        type: 'rectangle',
        x,
        y,
        width: 200,
        height: 150,
        rotation: 0,
        fill: '#374151',
        stroke: '#000',
        strokeWidth: 0,
        opacity: 1,
        borderRadius: 8,
        locked: false,
        visible: true,
        name: 'Image Placeholder',
      };
  }
}

type InteractionMode = 'none' | 'drawing' | 'selecting' | 'moving' | 'resizing' | 'panning';

export function Canvas() {
  const {
    zoom, panX, panY, setZoom, setPan, showGrid, activeTool,
    elements, selectedIds, addElement, updateElement, selectElement,
    toggleSelectElement, clearSelection, setSelectedIds, setActiveTool,
  } = useStore();

  const canvasRef = useRef<HTMLDivElement>(null);
  const interactionMode = useRef<InteractionMode>('none');
  const lastMouse = useRef({ x: 0, y: 0 });
  const drawStart = useRef({ x: 0, y: 0 });
  const resizeHandle = useRef<ResizeHandle>('se');
  const resizeElementId = useRef<string>('');
  const resizeStartBounds = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const moveStartPositions = useRef<Map<string, { x: number; y: number }>>(new Map());

  // Preview state for drawing
  const [drawPreview, setDrawPreview] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  // Marquee selection state
  const [marquee, setMarquee] = useState<{ startX: number; startY: number; currentX: number; currentY: number } | null>(null);

  const isCreationTool = (tool: string): tool is ElementType => {
    return ['rectangle', 'ellipse', 'line', 'text', 'frame'].includes(tool);
  };

  const screenToCanvas = useCallback(
    (clientX: number, clientY: number) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: (clientX - rect.left - panX) / zoom,
        y: (clientY - rect.top - panY) / zoom,
      };
    },
    [panX, panY, zoom]
  );

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        const newZoom = Math.min(Math.max(zoom * delta, 0.1), 10);
        setZoom(newZoom);
      }
    },
    [zoom, setZoom]
  );

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Middle mouse or hand tool for panning
    if (e.button === 1 || (e.button === 0 && activeTool === 'hand')) {
      e.preventDefault();
      interactionMode.current = 'panning';
      lastMouse.current = { x: e.clientX, y: e.clientY };
      return;
    }

    if (e.button !== 0) return;

    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    if (isCreationTool(activeTool)) {
      // Start drawing
      interactionMode.current = 'drawing';
      drawStart.current = canvasPos;
      setDrawPreview({ x: canvasPos.x, y: canvasPos.y, width: 0, height: 0 });
    } else if (activeTool === 'select') {
      // Clicked on empty space - start marquee
      interactionMode.current = 'selecting';
      drawStart.current = canvasPos;
      if (!e.ctrlKey && !e.metaKey) {
        clearSelection();
      }
      setMarquee({
        startX: canvasPos.x,
        startY: canvasPos.y,
        currentX: canvasPos.x,
        currentY: canvasPos.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const mode = interactionMode.current;

    if (mode === 'panning') {
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      setPan(panX + dx, panY + dy);
      lastMouse.current = { x: e.clientX, y: e.clientY };
      return;
    }

    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    if (mode === 'drawing') {
      const x = Math.min(drawStart.current.x, canvasPos.x);
      const y = Math.min(drawStart.current.y, canvasPos.y);
      const width = Math.abs(canvasPos.x - drawStart.current.x);
      const height = Math.abs(canvasPos.y - drawStart.current.y);
      setDrawPreview({ x, y, width, height });
    } else if (mode === 'selecting') {
      setMarquee((prev) =>
        prev ? { ...prev, currentX: canvasPos.x, currentY: canvasPos.y } : null
      );
    } else if (mode === 'moving') {
      const dx = canvasPos.x - drawStart.current.x;
      const dy = canvasPos.y - drawStart.current.y;
      for (const [id, startPos] of moveStartPositions.current) {
        updateElement(id, { x: startPos.x + dx, y: startPos.y + dy });
      }
    } else if (mode === 'resizing') {
      const handle = resizeHandle.current;
      const bounds = resizeStartBounds.current;
      const dx = canvasPos.x - drawStart.current.x;
      const dy = canvasPos.y - drawStart.current.y;

      let newX = bounds.x;
      let newY = bounds.y;
      let newWidth = bounds.width;
      let newHeight = bounds.height;

      if (handle.includes('w')) {
        newX = bounds.x + dx;
        newWidth = bounds.width - dx;
      }
      if (handle.includes('e')) {
        newWidth = bounds.width + dx;
      }
      if (handle.includes('n')) {
        newY = bounds.y + dy;
        newHeight = bounds.height - dy;
      }
      if (handle.includes('s')) {
        newHeight = bounds.height + dy;
      }

      // Enforce minimum size
      if (newWidth < 1) {
        newWidth = 1;
      }
      if (newHeight < 1) {
        newHeight = 1;
      }

      updateElement(resizeElementId.current, { x: newX, y: newY, width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    const mode = interactionMode.current;

    if (mode === 'drawing' && drawPreview) {
      // Only create if has some size
      if (drawPreview.width > 2 || drawPreview.height > 2) {
        const elementType = activeTool as ElementType;
        const newElement = getDefaultElement(
          elementType,
          drawPreview.x,
          drawPreview.y,
          drawPreview.width,
          drawPreview.height
        );
        addElement(newElement);
        selectElement(newElement.id);
        setActiveTool('select');
      }
      setDrawPreview(null);
    } else if (mode === 'selecting' && marquee) {
      // Find elements intersecting the marquee
      const mx = Math.min(marquee.startX, marquee.currentX);
      const my = Math.min(marquee.startY, marquee.currentY);
      const mw = Math.abs(marquee.currentX - marquee.startX);
      const mh = Math.abs(marquee.currentY - marquee.startY);

      if (mw > 2 || mh > 2) {
        const intersecting = elements.filter((el) => {
          return (
            el.x < mx + mw &&
            el.x + el.width > mx &&
            el.y < my + mh &&
            el.y + el.height > my
          );
        });
        setSelectedIds(intersecting.map((el) => el.id));
      }
      setMarquee(null);
    }

    interactionMode.current = 'none';
  };

  const handleElementMouseDown = (e: React.MouseEvent, elementId: string) => {
    if (activeTool !== 'select') return;

    e.stopPropagation();
    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    if (e.ctrlKey || e.metaKey) {
      toggleSelectElement(elementId);
      return;
    }

    if (!selectedIds.includes(elementId)) {
      selectElement(elementId);
    }

    // Start moving
    interactionMode.current = 'moving';
    drawStart.current = canvasPos;
    moveStartPositions.current = new Map();

    const idsToMove = selectedIds.includes(elementId) ? selectedIds : [elementId];
    for (const id of idsToMove) {
      const el = elements.find((e) => e.id === id);
      if (el) {
        moveStartPositions.current.set(id, { x: el.x, y: el.y });
      }
    }
  };

  const handleResizeStart = (e: React.MouseEvent, handle: ResizeHandle, elementId: string) => {
    e.stopPropagation();
    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    interactionMode.current = 'resizing';
    resizeHandle.current = handle;
    resizeElementId.current = elementId;
    drawStart.current = canvasPos;

    const el = elements.find((el) => el.id === elementId);
    if (el) {
      resizeStartBounds.current = { x: el.x, y: el.y, width: el.width, height: el.height };
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('component-type') as ComponentType;
    if (!componentType) return;

    const canvasPos = screenToCanvas(e.clientX, e.clientY);
    const newElement = getComponentPreset(componentType, canvasPos.x, canvasPos.y);
    addElement(newElement);
    selectElement(newElement.id);
  };

  const getCursor = () => {
    if (activeTool === 'hand') return 'cursor-grab';
    if (activeTool === 'select') return 'cursor-default';
    return 'cursor-crosshair';
  };

  const gridSize = 20 * zoom;
  const offsetX = (panX % gridSize + gridSize) % gridSize;
  const offsetY = (panY % gridSize + gridSize) % gridSize;

  return (
    <div
      ref={canvasRef}
      className={`flex-1 relative overflow-hidden bg-[#1a1a1a] ${getCursor()}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Grid overlay */}
      {showGrid && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width={gridSize}
              height={gridSize}
              patternUnits="userSpaceOnUse"
              x={offsetX}
              y={offsetY}
            >
              <path
                d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      )}

      {/* Canvas content */}
      <div
        className="absolute"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        {/* Artboard */}
        <div
          className="absolute bg-white rounded shadow-lg"
          style={{ left: 100, top: 100, width: 375, height: 812 }}
        >
          <div className="absolute -top-6 left-0 text-[11px] text-gray-400 whitespace-nowrap">
            Mobile App - 375 x 812
          </div>
        </div>

        {/* Render elements */}
        {elements.map((element) => (
          <CanvasElementComponent
            key={element.id}
            element={element}
            isSelected={selectedIds.includes(element.id)}
            onMouseDown={handleElementMouseDown}
            onResizeStart={handleResizeStart}
          />
        ))}

        {/* Draw preview */}
        {drawPreview && (
          <div
            style={{
              position: 'absolute',
              left: drawPreview.x,
              top: drawPreview.y,
              width: drawPreview.width,
              height: drawPreview.height,
              border: '2px dashed #3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Marquee selection */}
        {marquee && (
          <SelectionBox
            startX={marquee.startX}
            startY={marquee.startY}
            currentX={marquee.currentX}
            currentY={marquee.currentY}
          />
        )}
      </div>

      {/* Zoom indicator */}
      <div className="absolute bottom-3 left-3 px-2 py-1 bg-[#1e1e1e]/80 rounded text-[11px] text-gray-400">
        {Math.round(zoom * 100)}%
      </div>
    </div>
  );
}

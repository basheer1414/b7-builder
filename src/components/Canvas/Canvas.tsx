import { useRef, useCallback, useEffect } from 'react';
import { useStore } from '../../store/useStore';

export function Canvas() {
  const { zoom, panX, panY, setZoom, setPan, showGrid, activeTool } = useStore();
  const canvasRef = useRef<HTMLDivElement>(null);
  const isPanning = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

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
    if (e.button === 1 || (e.button === 0 && activeTool === 'hand')) {
      e.preventDefault();
      isPanning.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning.current) {
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      setPan(panX + dx, panY + dy);
      lastMouse.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handleMouseUp = () => {
    isPanning.current = false;
  };

  const gridSize = 20 * zoom;
  const offsetX = (panX % gridSize + gridSize) % gridSize;
  const offsetY = (panY % gridSize + gridSize) % gridSize;

  return (
    <div
      ref={canvasRef}
      className={`flex-1 relative overflow-hidden bg-[#1a1a1a] ${activeTool === 'hand' ? 'cursor-grab' : 'cursor-crosshair'}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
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
          {/* Artboard label */}
          <div
            className="absolute -top-6 left-0 text-[11px] text-gray-400 whitespace-nowrap"
          >
            Mobile App — 375 × 812
          </div>
        </div>
      </div>

      {/* Zoom indicator */}
      <div className="absolute bottom-3 left-3 px-2 py-1 bg-[#1e1e1e]/80 rounded text-[11px] text-gray-400">
        {Math.round(zoom * 100)}%
      </div>
    </div>
  );
}

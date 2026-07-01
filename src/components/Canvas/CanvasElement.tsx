import type { DesignElement, ResizeHandle } from '../../types';

interface CanvasElementProps {
  element: DesignElement;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, elementId: string) => void;
  onResizeStart: (e: React.MouseEvent, handle: ResizeHandle, elementId: string) => void;
}

const handles: { handle: ResizeHandle; style: React.CSSProperties }[] = [
  { handle: 'nw', style: { top: -4, left: -4, cursor: 'nw-resize' } },
  { handle: 'n', style: { top: -4, left: '50%', marginLeft: -4, cursor: 'n-resize' } },
  { handle: 'ne', style: { top: -4, right: -4, cursor: 'ne-resize' } },
  { handle: 'e', style: { top: '50%', right: -4, marginTop: -4, cursor: 'e-resize' } },
  { handle: 'se', style: { bottom: -4, right: -4, cursor: 'se-resize' } },
  { handle: 's', style: { bottom: -4, left: '50%', marginLeft: -4, cursor: 's-resize' } },
  { handle: 'sw', style: { bottom: -4, left: -4, cursor: 'sw-resize' } },
  { handle: 'w', style: { top: '50%', left: -4, marginTop: -4, cursor: 'w-resize' } },
];

export function CanvasElementComponent({ element, isSelected, onMouseDown, onResizeStart }: CanvasElementProps) {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: element.x,
    top: element.y,
    width: element.width,
    height: element.height,
    opacity: element.opacity,
    transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
    display: element.visible ? undefined : 'none',
  };

  const renderElement = () => {
    switch (element.type) {
      case 'rectangle':
        return (
          <div
            style={{
              ...baseStyle,
              backgroundColor: element.fill,
              border: element.strokeWidth ? `${element.strokeWidth}px solid ${element.stroke}` : undefined,
              borderRadius: element.borderRadius,
            }}
          />
        );
      case 'ellipse':
        return (
          <div
            style={{
              ...baseStyle,
              backgroundColor: element.fill,
              border: element.strokeWidth ? `${element.strokeWidth}px solid ${element.stroke}` : undefined,
              borderRadius: '50%',
            }}
          />
        );
      case 'line':
        return (
          <div
            style={{
              ...baseStyle,
              height: 2,
              backgroundColor: element.stroke || element.fill,
            }}
          />
        );
      case 'text': {
        const textEl = element as DesignElement & { text?: string; fontFamily?: string; fontSize?: number; fontWeight?: number; textAlign?: string; textColor?: string };
        return (
          <div
            style={{
              ...baseStyle,
              color: textEl.textColor || '#000',
              fontFamily: textEl.fontFamily || 'sans-serif',
              fontSize: textEl.fontSize || 16,
              fontWeight: textEl.fontWeight || 400,
              textAlign: (textEl.textAlign as React.CSSProperties['textAlign']) || 'left',
              display: element.visible === false ? 'none' : 'flex',
              alignItems: 'center',
            }}
          >
            {textEl.text || 'Text'}
          </div>
        );
      }
      case 'frame':
        return (
          <div
            style={{
              ...baseStyle,
              border: `2px dashed ${element.stroke || '#666'}`,
              backgroundColor: element.fill || 'transparent',
            }}
          />
        );
      default:
        return <div style={baseStyle} />;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        pointerEvents: element.locked ? 'none' : 'auto',
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onMouseDown(e, element.id);
      }}
    >
      {/* Element visual */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {(() => {
          const el = renderElement();
          // Override the position for inner rendering (rendered inside a positioned container)
          if (el) {
            const props = el.props as { style?: React.CSSProperties };
            return (
              <div
                style={{
                  ...props.style,
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  height: element.type === 'line' ? 2 : '100%',
                }}
              >
                {el.props.children}
              </div>
            );
          }
          return null;
        })()}
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: -1,
              border: '2px solid #3b82f6',
              pointerEvents: 'none',
            }}
          />
          {handles.map(({ handle, style }) => (
            <div
              key={handle}
              style={{
                position: 'absolute',
                width: 8,
                height: 8,
                backgroundColor: '#fff',
                border: '1px solid #3b82f6',
                ...style,
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onResizeStart(e, handle, element.id);
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}

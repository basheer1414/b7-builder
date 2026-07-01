import type { DesignElement, TextElement, FrameElement } from '../types';

function isTextElement(element: DesignElement): element is TextElement {
  return element.type === 'text';
}

function isFrameElement(element: DesignElement): element is FrameElement {
  return element.type === 'frame';
}

function sanitizeClassName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'element';
}

function indent(str: string, level: number): string {
  const spaces = '  '.repeat(level);
  return str
    .split('\n')
    .map((line) => (line.trim() ? spaces + line : line))
    .join('\n');
}

// ============ JSX Generation ============

export function generateJSX(element: DesignElement): string {
  if (isTextElement(element)) {
    return generateTextJSX(element);
  }
  if (isFrameElement(element)) {
    return generateFrameJSX(element);
  }

  switch (element.type) {
    case 'ellipse':
      return generateEllipseJSX(element);
    case 'line':
      return generateLineJSX(element);
    default:
      return generateRectangleJSX(element);
  }
}

function generateRectangleJSX(element: DesignElement): string {
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `backgroundColor: '${element.fill}'`,
  ];
  if (element.borderRadius > 0) styles.push(`borderRadius: ${element.borderRadius}px`);
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: '${element.strokeWidth}px solid ${element.stroke}'`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div style={{\n  ${styles.join(',\n  ')}\n}}></div>`;
}

function generateEllipseJSX(element: DesignElement): string {
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `backgroundColor: '${element.fill}'`,
    `borderRadius: '50%'`,
  ];
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: '${element.strokeWidth}px solid ${element.stroke}'`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div style={{\n  ${styles.join(',\n  ')}\n}}></div>`;
}

function generateLineJSX(element: DesignElement): string {
  const color = element.stroke || element.fill;
  const height = element.strokeWidth || 2;
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${height}px`,
    `backgroundColor: '${color}'`,
  ];
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div style={{\n  ${styles.join(',\n  ')}\n}}></div>`;
}

function generateTextJSX(element: TextElement): string {
  const styles: string[] = [
    `fontFamily: '${element.fontFamily}'`,
    `fontSize: ${element.fontSize}px`,
    `fontWeight: ${element.fontWeight}`,
    `color: '${element.textColor}'`,
    `textAlign: '${element.textAlign}'`,
  ];
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<p style={{\n  ${styles.join(',\n  ')}\n}}>${element.text}</p>`;
}

function generateFrameJSX(element: FrameElement): string {
  const styles: string[] = [
    `position: 'relative'`,
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `backgroundColor: '${element.fill}'`,
  ];
  if (element.borderRadius > 0) styles.push(`borderRadius: ${element.borderRadius}px`);
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: '${element.strokeWidth}px solid ${element.stroke}'`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div style={{\n  ${styles.join(',\n  ')}\n}}>\n  {/* children */}\n</div>`;
}

// ============ HTML Generation ============

export function generateHTML(element: DesignElement): string {
  if (isTextElement(element)) {
    return generateTextHTML(element);
  }
  if (isFrameElement(element)) {
    return generateFrameHTML(element);
  }

  switch (element.type) {
    case 'ellipse':
      return generateEllipseHTML(element);
    case 'line':
      return generateLineHTML(element);
    default:
      return generateRectangleHTML(element);
  }
}

function buildHTMLStyle(styles: string[]): string {
  return styles.join('; ');
}

function generateRectangleHTML(element: DesignElement): string {
  const className = sanitizeClassName(element.name);
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `background-color: ${element.fill}`,
  ];
  if (element.borderRadius > 0) styles.push(`border-radius: ${element.borderRadius}px`);
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: ${element.strokeWidth}px solid ${element.stroke}`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div class="${className}" style="${buildHTMLStyle(styles)}"></div>`;
}

function generateEllipseHTML(element: DesignElement): string {
  const className = sanitizeClassName(element.name);
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `background-color: ${element.fill}`,
    `border-radius: 50%`,
  ];
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: ${element.strokeWidth}px solid ${element.stroke}`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div class="${className}" style="${buildHTMLStyle(styles)}"></div>`;
}

function generateLineHTML(element: DesignElement): string {
  const className = sanitizeClassName(element.name);
  const color = element.stroke || element.fill;
  const height = element.strokeWidth || 2;
  const styles: string[] = [
    `width: ${element.width}px`,
    `height: ${height}px`,
    `background-color: ${color}`,
  ];
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div class="${className}" style="${buildHTMLStyle(styles)}"></div>`;
}

function generateTextHTML(element: TextElement): string {
  const className = sanitizeClassName(element.name);
  const styles: string[] = [
    `font-family: ${element.fontFamily}`,
    `font-size: ${element.fontSize}px`,
    `font-weight: ${element.fontWeight}`,
    `color: ${element.textColor}`,
    `text-align: ${element.textAlign}`,
  ];
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<p class="${className}" style="${buildHTMLStyle(styles)}">${element.text}</p>`;
}

function generateFrameHTML(element: FrameElement): string {
  const className = sanitizeClassName(element.name);
  const styles: string[] = [
    `position: relative`,
    `width: ${element.width}px`,
    `height: ${element.height}px`,
    `background-color: ${element.fill}`,
  ];
  if (element.borderRadius > 0) styles.push(`border-radius: ${element.borderRadius}px`);
  if (element.strokeWidth > 0 && element.stroke) {
    styles.push(`border: ${element.strokeWidth}px solid ${element.stroke}`);
  }
  if (element.opacity < 1) styles.push(`opacity: ${element.opacity}`);

  return `<div class="${className}" style="${buildHTMLStyle(styles)}">\n  <!-- children -->\n</div>`;
}

// ============ CSS Generation ============

export function generateCSS(element: DesignElement): string {
  const className = sanitizeClassName(element.name);
  const rules: string[] = [
    'position: absolute;',
    `left: ${element.x}px;`,
    `top: ${element.y}px;`,
    `width: ${element.width}px;`,
    `height: ${element.height}px;`,
  ];

  if (isTextElement(element)) {
    rules.push(`font-family: ${element.fontFamily};`);
    rules.push(`font-size: ${element.fontSize}px;`);
    rules.push(`font-weight: ${element.fontWeight};`);
    rules.push(`color: ${element.textColor};`);
    rules.push(`text-align: ${element.textAlign};`);
  } else {
    rules.push(`background-color: ${element.fill};`);
    if (element.type === 'ellipse') {
      rules.push('border-radius: 50%;');
    } else if (element.borderRadius > 0) {
      rules.push(`border-radius: ${element.borderRadius}px;`);
    }
    if (element.type === 'line') {
      const color = element.stroke || element.fill;
      const height = element.strokeWidth || 2;
      rules[4] = `height: ${height}px;`;
      rules[5] = `background-color: ${color};`;
    }
  }

  if (element.strokeWidth > 0 && element.stroke && element.type !== 'line') {
    rules.push(`border: ${element.strokeWidth}px solid ${element.stroke};`);
  }
  if (element.opacity < 1) {
    rules.push(`opacity: ${element.opacity};`);
  }

  const rulesStr = rules.map((r) => `  ${r}`).join('\n');
  return `.${className} {\n${rulesStr}\n}`;
}

// ============ Tailwind Generation ============

export function generateTailwind(element: DesignElement): string {
  if (isTextElement(element)) {
    return generateTextTailwind(element);
  }

  const classes: string[] = [];
  classes.push(`w-[${element.width}px]`);
  classes.push(`h-[${element.height}px]`);
  classes.push(`bg-[${element.fill}]`);

  if (element.type === 'ellipse') {
    classes.push('rounded-full');
  } else if (element.borderRadius > 0) {
    classes.push(`rounded-[${element.borderRadius}px]`);
  }

  if (element.strokeWidth > 0 && element.stroke) {
    classes.push(`border-[${element.strokeWidth}px]`);
    classes.push(`border-[${element.stroke}]`);
  }

  if (element.opacity < 1) {
    const opacityPercent = Math.round(element.opacity * 100);
    classes.push(`opacity-[${opacityPercent}]`);
  }

  if (element.type === 'line') {
    const color = element.stroke || element.fill;
    const height = element.strokeWidth || 2;
    return `<div className="${`w-[${element.width}px] h-[${height}px] bg-[${color}]`}"></div>`;
  }

  if (isFrameElement(element)) {
    classes.push('relative');
    return `<div className="${classes.join(' ')}">\n  {/* children */}\n</div>`;
  }

  return `<div className="${classes.join(' ')}"></div>`;
}

function generateTextTailwind(element: TextElement): string {
  const classes: string[] = [];
  classes.push(`text-[${element.fontSize}px]`);
  classes.push(`font-[${element.fontWeight}]`);
  classes.push(`text-[${element.textColor}]`);
  if (element.textAlign === 'center') classes.push('text-center');
  else if (element.textAlign === 'right') classes.push('text-right');
  else classes.push('text-left');

  if (element.opacity < 1) {
    const opacityPercent = Math.round(element.opacity * 100);
    classes.push(`opacity-[${opacityPercent}]`);
  }

  return `<p className="${classes.join(' ')}">${element.text}</p>`;
}

// ============ Page-level Generators ============

export function generatePageJSX(elements: DesignElement[]): string {
  if (elements.length === 0) return '// No elements on canvas';
  const children = elements.map((el) => indent(generateJSX(el), 2)).join('\n\n');
  return `function Page() {\n  return (\n    <div style={{ position: 'relative', width: '100%', height: '100%' }}>\n${children}\n    </div>\n  );\n}`;
}

export function generatePageHTML(elements: DesignElement[]): string {
  if (elements.length === 0) return '<!-- No elements on canvas -->';
  const children = elements.map((el) => indent(generateHTML(el), 1)).join('\n\n');
  return `<div style="position: relative; width: 100%; height: 100%;">\n${children}\n</div>`;
}

export function generatePageCSS(elements: DesignElement[]): string {
  if (elements.length === 0) return '/* No elements on canvas */';
  return elements.map((el) => generateCSS(el)).join('\n\n');
}

export function generatePageTailwind(elements: DesignElement[]): string {
  if (elements.length === 0) return '<!-- No elements on canvas -->';
  const children = elements.map((el) => indent(generateTailwind(el), 1)).join('\n\n');
  return `<div className="relative w-full h-full">\n${children}\n</div>`;
}

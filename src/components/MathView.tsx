import React, { useMemo } from 'react';
import katex from 'katex';

interface MathViewProps {
  content: string;
  className?: string;
  block?: boolean;
}

export const MathView: React.FC<MathViewProps> = ({ content, className = '', block = false }) => {
  const renderedHtml = useMemo(() => {
    if (!content) return '';

    // If string contains $$ or \( \) or \[ \] delimiters, parse segments
    const hasMathDelimiters = content.includes('$$') || content.includes('\\(') || content.includes('\\[');

    if (!hasMathDelimiters && (content.startsWith('\\') || block)) {
      try {
        return katex.renderToString(content, {
          displayMode: block,
          throwOnError: false,
        });
      } catch {
        return content;
      }
    }

    // Replace display math $$...$$
    let formatted = content.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
      try {
        return katex.renderToString(math.trim(), { displayMode: true, throwOnError: false });
      } catch {
        return `$$${math}$$`;
      }
    });

    // Replace display math \[...\]
    formatted = formatted.replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => {
      try {
        return katex.renderToString(math.trim(), { displayMode: true, throwOnError: false });
      } catch {
        return `\\[${math}\\]`;
      }
    });

    // Replace inline math \(...\)
    formatted = formatted.replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => {
      try {
        return katex.renderToString(math.trim(), { displayMode: false, throwOnError: false });
      } catch {
        return `\\(${math}\\)`;
      }
    });

    return formatted;
  }, [content, block]);

  return (
    <span
      className={`inline-block ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};

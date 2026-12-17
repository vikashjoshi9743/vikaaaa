import React from 'react';

interface AmbientBackdropProps {
  variant?: 'dark' | 'light' | 'section';
  className?: string;
}

/**
 * Reusable, zero-CLS ambient background glow & blurred gradient orbs
 * using blue, cyan, purple, and subtle pink hues with opposing drift paths.
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({
  variant = 'light',
  className = '',
}) => {
  if (variant === 'dark') {
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      >
        <div
          className="ambient-blob ambient-blob-purple -top-24 -left-16 w-72 h-72 sm:w-96 sm:h-96 opacity-35"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.55) 0%, rgba(91, 63, 168, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-blue top-1/4 right-1/4 w-64 h-64 sm:w-80 sm:h-80 opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(59, 130, 246, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-cyan -bottom-24 left-1/3 w-72 h-72 sm:w-96 sm:h-96 opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.45) 0%, rgba(34, 211, 238, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-pink -bottom-16 -right-12 w-60 h-60 sm:w-80 sm:h-80 opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(244, 114, 182, 0.42) 0%, rgba(244, 114, 182, 0) 72%)' }}
        />
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      >
        <div
          className="ambient-blob ambient-blob-purple -top-20 -left-16 w-72 h-72 sm:w-96 sm:h-96 opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(91, 63, 168, 0.22) 0%, rgba(91, 63, 168, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-cyan top-1/3 -right-16 w-72 h-72 sm:w-96 sm:h-96 opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, rgba(34, 211, 238, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-blue -bottom-24 left-1/3 w-80 h-80 opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(59, 130, 246, 0) 72%)' }}
        />
        <div
          className="ambient-blob ambient-blob-pink bottom-6 right-1/4 w-64 h-64 opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(236, 72, 153, 0.14) 0%, rgba(236, 72, 153, 0) 72%)' }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
    >
      <div
        className="ambient-blob ambient-blob-blue -top-24 left-1/4 w-72 h-72 opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(59, 130, 246, 0) 72%)' }}
      />
      <div
        className="ambient-blob ambient-blob-purple top-1/2 -left-12 w-64 h-64 opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(91, 63, 168, 0.18) 0%, rgba(91, 63, 168, 0) 72%)' }}
      />
      <div
        className="ambient-blob ambient-blob-pink -bottom-20 right-1/4 w-64 h-64 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, rgba(236, 72, 153, 0) 72%)' }}
      />
    </div>
  );
};

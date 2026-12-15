import React from 'react';

export type BuildMode = 'hand-crafted' | 'ai-assisted';

export function AiSparkleIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`w-4 h-4 shrink-0 ${className}`}>
      <path d="M12 1.5C12.35 7.3 16.7 11.65 22.5 12C16.7 12.35 12.35 16.7 12 22.5C11.65 16.7 7.3 12.35 1.5 12C7.3 11.65 11.65 7.3 12 1.5Z" />
    </svg>
  );
}

export default function BuildBadge({
  year,
  mode,
  variant = 'default'
}: {
  year: string;
  mode: BuildMode;
  variant?: 'default' | 'card';
}) {
  const isHandCrafted = mode === 'hand-crafted';

  const textColor =
    variant === 'card'
      ? 'text-shade5 group-hover:text-white/85 group-touch-active:text-white/85'
      : 'text-shade5';

  const symbolColor =
    variant === 'card'
      ? 'text-blue group-hover:text-white group-touch-active:text-white'
      : 'text-blue';

  return (
    <span
      title={
        isHandCrafted
          ? `Built from scratch without AI (${year})`
          : `Built with AI assistance (${year})`
      }
      className={`inline-flex items-center gap-1 font-mono text-xs font-medium tracking-normal whitespace-nowrap transition-colors ${textColor}`}>
      <span
        className={`inline-flex items-center font-semibold transition-colors ${symbolColor}`}>
        {isHandCrafted ? '</>' : <AiSparkleIcon />}
      </span>
      <span>{year}</span>
    </span>
  );
}

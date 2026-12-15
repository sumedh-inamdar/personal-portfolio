import React from 'react';

export default function FeatureTech({ name }: { name: string }) {
  return (
    <div className="m-0.5 px-2.5 py-1 bg-shade0 dark:bg-shade0/90 text-shade8 font-mono text-xs font-medium border border-shade3 group-hover:border-white/50 group-touch-active:border-white/50 rounded-md transition-colors">
      {name}
    </div>
  );
}

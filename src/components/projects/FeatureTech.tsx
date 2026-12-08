import React from 'react';

export default function FeatureTech({ name }: { name: string }) {
  return (
    <div className="m-0.5 px-2.5 py-1 bg-shade0 text-shade8 font-mono text-xs font-medium border border-shade8/80 group-hover:border-shade0 rounded-md transition-colors">
      {name}
    </div>
  );
}

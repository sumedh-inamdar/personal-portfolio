import React from 'react';

interface SkillProps {
  name: string;
  src: string;
}

export default function SkillItem({ name, src }: SkillProps) {
  return (
    <div
      data-touch="true"
      className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-md border border-shade3 bg-shade0 hover:border-blue hover:-translate-y-0.5 touch-active:border-blue touch-active:-translate-y-0.5 transition-all duration-150 shadow-sm select-none">
      <img src={src} className="w-5 h-5 object-contain shrink-0" alt={name} />
      <span className="text-sm font-medium text-shade8 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

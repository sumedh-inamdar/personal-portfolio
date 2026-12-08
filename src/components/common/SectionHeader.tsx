import React from 'react';

export default function SectionHeader({
  title,
  visible = true
}: {
  title: string;
  visible?: boolean;
}) {
  return (
    <div
      className={`relative isolate flex items-center w-full sm:w-7/12 opacity-0 ${
        visible ? 'animateFadeinUp' : ''
      }`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 sm:-inset-x-6 -inset-y-4 -z-10 about-text-halo"
      />
      <h2 className="text-3xl font-bold text-shade8 tracking-tighter mr-4">
        {title}
      </h2>
      <div className="flex-1 h-px bg-shade3"></div>
    </div>
  );
}

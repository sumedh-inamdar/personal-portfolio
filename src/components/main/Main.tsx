import React, { ReactNode, useEffect, useState } from 'react';

interface MainProps {
  children: ReactNode;
}

const ROLES = [
  { before: 'front-end ', accent: 'developer', after: '' },
  { before: 'software ', accent: 'engineer', after: '' },
  { before: '', accent: 'tennis', after: ' player' }
];

export default function Main({ children }: MainProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRole = ROLES[roleIdx];
  const fullLength =
    currentRole.before.length +
    currentRole.accent.length +
    currentRole.after.length;

  useEffect(() => {
    let delay = isDeleting ? 35 : 68;
    if (!isDeleting && charCount === fullLength) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < fullLength) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === fullLength) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, fullLength, isDeleting]);

  const visibleBefore = currentRole.before.slice(0, charCount);
  const visibleAccent = currentRole.accent.slice(
    0,
    Math.max(0, charCount - currentRole.before.length)
  );
  const visibleAfter = currentRole.after.slice(
    0,
    Math.max(
      0,
      charCount - currentRole.before.length - currentRole.accent.length
    )
  );

  return (
    <main className="block max-w-6xl mx-auto px-6 md:px-16 lg:px-20">
      <section
        id="top"
        className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 pt-24 pb-12">
        <div className="relative isolate w-full lg:w-5/12 flex flex-col justify-center space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 sm:-inset-x-12 -inset-y-14 -z-10 hero-text-halo"
          />
          <h1 className="text-5xl md:text-6xl text-shade8 tracking-tightest animateFadeinUp delay1000 opacity-0">
            <b className="font-extrabold">Sumedh</b> Inamdar
          </h1>
          <h2 className="text-xl sm:text-2xl font-normal flex items-center h-8 animateFadeinUp delay1200 opacity-0 text-shade7">
            <span className="font-mono select-none">{`>`}</span>
            <span className="ml-2.5 font-mono tracking-normal whitespace-nowrap border-r-[0.14em] border-shade5 pr-0.5 animateCaret">
              <span>{visibleBefore}</span>
              <span className="text-blue font-medium">{visibleAccent}</span>
              <span>{visibleAfter}</span>
            </span>
          </h2>
          <p className="text-base text-shade7 font-normal leading-relaxed max-w-md animateFadeinUp delay1200 opacity-0">
            Building real-time 3D visualization, operational tooling, and
            interactive web applications.
          </p>
          <div className="flex items-center space-x-6 pt-1 animateFadeinUp delay1200 opacity-0">
            <a href="#projects" className="btn-cta-primary">
              <span>View Projects</span>
              <span className="btn-cta-arrow">&rarr;</span>
            </a>
            <a href="#about" className="btn-cta-ghost">
              <span>About</span>
              <span className="btn-cta-arrow">&rarr;</span>
            </a>
          </div>
        </div>
        <div
          data-orbit-zone="true"
          aria-label="Interactive 3D corridor orbit zone"
          className="w-full lg:w-7/12 h-[260px] sm:h-[340px] lg:h-[460px] relative flex items-end justify-end cursor-grab active:cursor-grabbing select-none touch-pan-y animateFadeinUp delay1200 opacity-0">
          <span className="pointer-events-none text-[11px] font-mono uppercase tracking-wider text-shade4 pb-2 pr-1">
            Drag to orbit &middot; Click anywhere to pulse
          </span>
        </div>
      </section>
      {children}
    </main>
  );
}

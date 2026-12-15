import React from 'react';
import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';
import ThemeToggle from './ThemeToggle';

let lastScroll = 0;
const hysteresis = 50;

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const currentScroll = window.scrollY;

  if (
    currentScroll > lastScroll &&
    !header?.classList.contains('-translate-y-full')
  ) {
    if (currentScroll - lastScroll > hysteresis)
      header?.classList.add('-translate-y-full');
    else return;
  } else if (
    currentScroll < lastScroll &&
    header?.classList.contains('-translate-y-full')
  )
    header?.classList.remove('-translate-y-full');

  lastScroll = currentScroll;
});

export default function Header() {
  return (
    <header className="transition-all duration-300 ease-in z-50 fixed inset-x-0 top-0 h-16 flex justify-between px-6 sm:px-10 items-center bg-shade0/80 backdrop-blur-md">
      <div className="opacity-0 animateFadeinDown">
        <a
          href="#top"
          aria-label="Sumedh Inamdar — Home"
          className="group inline-flex items-center py-1 font-mono font-bold text-[22px] tracking-[-0.03em] leading-none select-none touch-active:scale-95 transition-transform duration-150">
          <span className="text-blue mr-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-touch-active:translate-x-0.5">
            &gt;
          </span>
          <span className="text-shade8 group-hover:text-blue group-touch-active:text-blue transition-colors duration-150">
            si
          </span>
          <span className="text-blue group-hover:animateCaret group-touch-active:animateCaret">
            _
          </span>
        </a>
      </div>
      <div className="flex items-center gap-4 sm:gap-6">
        <DesktopMenu />
        <ThemeToggle />
        <MobileMenu />
      </div>
    </header>
  );
}

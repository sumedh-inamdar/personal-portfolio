import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';
import './tailwind.css';

if (typeof window !== 'undefined') {
  const releaseTimers = new Map<HTMLElement, number>();
  let activeElements: HTMLElement[] = [];
  let startX = 0;
  let startY = 0;
  let startTime = 0;

  const clearElement = (el: HTMLElement) => {
    const timer = releaseTimers.get(el);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      releaseTimers.delete(el);
    }
    delete el.dataset.touchActive;
  };

  const clearAllImmediate = () => {
    for (const el of activeElements) {
      clearElement(el);
    }
    activeElements = [];
    releaseTimers.forEach((timer, el) => {
      window.clearTimeout(timer);
      delete el.dataset.touchActive;
    });
    releaseTimers.clear();
  };

  window.addEventListener(
    'touchstart',
    (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;

      startX = touch.clientX;
      startY = touch.clientY;
      startTime = performance.now();
      activeElements = [];

      let node = event.target instanceof HTMLElement ? event.target : undefined;
      while (node && node !== document.body) {
        if (
          node.dataset.touch === 'true' ||
          node.tagName === 'A' ||
          node.tagName === 'BUTTON'
        ) {
          const existingTimer = releaseTimers.get(node);
          if (existingTimer !== undefined) {
            window.clearTimeout(existingTimer);
            releaseTimers.delete(node);
          }
          node.dataset.touchActive = 'true';
          activeElements.push(node);
        }
        node = node.parentElement ?? undefined;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (event: TouchEvent) => {
      if (activeElements.length === 0) return;
      const touch = event.touches[0];
      if (!touch) return;

      if (Math.hypot(touch.clientX - startX, touch.clientY - startY) > 10) {
        for (const el of activeElements) {
          clearElement(el);
        }
        activeElements = [];
      }
    },
    { passive: true }
  );

  const releaseTouch = () => {
    if (activeElements.length === 0) return;
    const elapsed = performance.now() - startTime;
    const holdMs = Math.max(0, 240 - elapsed);
    const toRelease = [...activeElements];
    activeElements = [];

    for (const el of toRelease) {
      if (holdMs === 0) {
        clearElement(el);
      } else {
        const timer = window.setTimeout(() => {
          delete el.dataset.touchActive;
          releaseTimers.delete(el);
        }, holdMs);
        releaseTimers.set(el, timer);
      }
    }
  };

  window.addEventListener('touchend', releaseTouch, { passive: true });
  window.addEventListener('touchcancel', clearAllImmediate, { passive: true });
  window.addEventListener('pagehide', clearAllImmediate);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearAllImmediate();
  });
}

const root = ReactDOM.createRoot(
  document.querySelector('#root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
if (module.hot) module.hot.accept();

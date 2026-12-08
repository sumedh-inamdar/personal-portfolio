import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="text-center text-sm text-shade6 font-normal py-6 pb-16 sm:pb-6">
        <a
          className="hover:text-blue transition-all"
          aria-label="External Link"
          rel="noreferrer"
          target="_blank"
          href="https://github.com/sumedh-inamdar/personal-portfolio">
          <div>{`Designed & Built by Sumedh Inamdar`}</div>
        </a>
      </div>
    </footer>
  );
}

import React, { useEffect, useRef } from 'react';
import FeatureTech from './FeatureTech';
import BuildBadge, { BuildMode } from '../common/BuildBadge';
import { useInView } from 'react-intersection-observer';

interface dataProps {
  data: {
    clip: string;
    poster: string;
    name: string;
    year: string;
    buildMode: BuildMode;
    description: string;
    tech: string[];
    link: string;
    github: string;
  };
}

export default function FeatureProj({ data }: dataProps) {
  // eslint-disable-next-line unicorn/no-null
  const videoRef = useRef<HTMLVideoElement>(null);

  const { ref: revealRef, inView: revealed } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const { ref: playRef, inView: isPlayingInView } = useInView({
    threshold: 0.35
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlayingInView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked by browser policy; poster remains visible
        });
      }
    } else {
      video.pause();
    }
  }, [isPlayingInView]);

  return (
    <li
      ref={revealRef}
      className="projWrap flex flex-col gap-3.5 md:gap-0 md:grid grid-cols-12 grid-rows-6 items-center min-h-[340px] py-4 md:py-0">
      {/* Mobile heading above video */}
      <div
        className={`flex md:hidden items-baseline justify-between w-full opacity-0 ${
          revealed ? 'animateFadeinUp' : ''
        }`}>
        <div className="projName text-2xl font-bold text-shade8 hover:text-blue active:text-blue transition-colors">
          <a
            href={data.link}
            aria-label={`Open ${data.name}`}
            rel="noreferrer"
            target="_blank">
            {data.name}
          </a>
        </div>
        <BuildBadge year={data.year} mode={data.buildMode} />
      </div>

      <a
        ref={playRef}
        href={data.link}
        aria-label={`Open ${data.name} live demo`}
        rel="noreferrer"
        target="_blank"
        className={`projMedia group block w-full relative z-0 rounded-xl overflow-hidden border border-shade3/90 hover:border-blue/60 touch-active:border-blue/60 bg-shade0 shadow-lg transition-colors duration-150 opacity-0 ${
          revealed ? 'projMediaVisible' : ''
        }`}>
        <video
          ref={videoRef}
          className="w-full h-auto block transition-transform duration-200 group-hover:scale-[1.015] group-touch-active:scale-[1.015]"
          muted
          playsInline
          preload="metadata"
          poster={data.poster}
          loop>
          <source src={data.clip} type="video/mp4" />
        </video>
      </a>

      <div
        className={`projData flex flex-col z-10 w-full opacity-0 ${
          revealed ? 'projDataVisible' : ''
        }`}>
        <div className="projBadge hidden md:flex items-baseline gap-2.5 mb-2">
          <div className="projName text-2xl font-bold text-shade8 hover:text-blue transition-colors">
            <a
              href={data.link}
              aria-label={`Open ${data.name}`}
              rel="noreferrer"
              target="_blank">
              {data.name}
            </a>
          </div>
          <BuildBadge year={data.year} mode={data.buildMode} />
        </div>

        <div
          data-touch="true"
          className="projCard rounded-xl border border-shade3/90 bg-shade0/95 dark:bg-shade1/90 backdrop-blur-md overflow-hidden">
          <div className="text-shade7 font-normal leading-relaxed text-base p-4 md:p-6">
            {data.description}
          </div>
          <div className="projTech flex flex-wrap gap-1 text-xs bg-shade1/60 border-t border-shade2/80 px-4 py-3 md:px-6 md:py-3.5">
            {data.tech.map((tech) => (
              <FeatureTech key={tech} name={tech} />
            ))}
          </div>
        </div>

        <div className="projLinks flex mt-3.5 mx-1 space-x-4 text-shade7">
          <a
            href={data.github}
            aria-label={`${data.name} GitHub repository`}
            rel="noreferrer"
            target="_blank"
            className="hover:scale-110 active:scale-90 hover:text-blue active:text-blue transition-all">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          <a
            href={data.link}
            aria-label={`${data.name} live site`}
            rel="noreferrer"
            target="_blank"
            className="hover:scale-110 active:scale-90 hover:text-blue active:text-blue transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              fill="currentColor"
              viewBox="0 0 16 16">
              <path
                fillRule="evenodd"
                d="M15 2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2zM0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm5.854 8.803a.5.5 0 1 1-.708-.707L9.243 6H6.475a.5.5 0 1 1 0-1h3.975a.5.5 0 0 1 .5.5v3.975a.5.5 0 1 1-1 0V6.707l-4.096 4.096z"
              />
            </svg>
          </a>
        </div>
      </div>
    </li>
  );
}

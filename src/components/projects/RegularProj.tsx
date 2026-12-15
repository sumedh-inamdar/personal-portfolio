import React from 'react';
import FeatureTech from './FeatureTech';
import BuildBadge, { BuildMode } from '../common/BuildBadge';
import { useInView } from 'react-intersection-observer';

interface dataProps {
  data: {
    name: string;
    year: string;
    buildMode: BuildMode;
    description: string;
    tech: string[];
    link: string;
    github: string;
    delay?: string;
  };
}
export default function RegularProj({ data }: dataProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15
  });
  return (
    <li
      ref={ref}
      data-touch="true"
      className="list-none min-h-[300px] transition-transform duration-200 hover:-translate-y-2 touch-active:-translate-y-1.5">
      <div
        data-touch="true"
        className={`group h-full min-h-[300px] flex flex-col space-y-6 p-6 text-left rounded-lg border border-shade3 hover:border-blue touch-active:border-blue shadow-lg bg-shade0/95 dark:bg-shade1/90 backdrop-blur-sm hover:bg-blue touch-active:bg-blue text-shade8 hover:text-white touch-active:text-white transition-colors duration-200 opacity-0 ${
          inView ? `animateFadeinUp ${data.delay ?? ''}` : ''
        }`}>
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <a
              href={data.link}
              aria-label="External Link"
              rel="noreferrer"
              target="_blank"
              className="active:text-blue transition-colors">
              <h3 className="font-bold text-xl">{data.name}</h3>
            </a>
            <BuildBadge year={data.year} mode={data.buildMode} variant="card" />
          </div>
          <div className="flex space-x-3 items-center shrink-0 pt-0.5">
            <a
              href={data.github}
              aria-label="External Link"
              rel="noreferrer"
              target="_blank"
              className="hover:scale-110 active:scale-90 active:text-blue transition-all">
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
              aria-label="External Link"
              rel="noreferrer"
              target="_blank"
              className="hover:scale-110 active:scale-90 active:text-blue transition-all">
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
        <p className="flex-1 text-base font-normal leading-relaxed text-shade7 group-hover:text-white group-touch-active:text-white">
          {data.description}
        </p>
        <div className="flex gap-1.5 flex-wrap">
          {data.tech.map((tech) => (
            <FeatureTech key={tech} name={tech} />
          ))}
        </div>
      </div>
    </li>
  );
}

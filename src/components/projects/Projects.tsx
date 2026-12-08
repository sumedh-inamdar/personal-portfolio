import React, { useState } from 'react';
import { featuredProjects, regularProjects } from '../../constants';
import FeatureProj from './FeatureProj';
import RegularProj from './RegularProj';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '../common/SectionHeader';
import { AiSparkleIcon } from '../common/BuildBadge';

export default function Projects() {
  const [showMore, setShowMore] = useState(false);
  const [inViewRef1, inView1] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });
  const [inViewRef2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });
  return (
    <section id="projects">
      <div className="min-h-[36px] space-y-3" ref={inViewRef1}>
        <SectionHeader title="Projects" visible={inView1} />
        <div
          className={`relative isolate inline-flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-shade6 opacity-0 ${
            inView1 ? 'animateFadeinUp delay100' : ''
          }`}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 sm:-inset-x-6 -inset-y-3 -z-10 about-text-halo"
          />
          <span className="inline-flex items-center gap-1.5">
            <span className="text-blue font-semibold">&lt;/&gt;</span>
            <span>Built from scratch without AI</span>
          </span>
          <span className="text-shade3 select-none">&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <AiSparkleIcon className="text-blue" />
            <span>Built with AI assistance</span>
          </span>
        </div>
      </div>
      <ul className="my-12 md:my-16 md:mb-12 space-y-0 md:space-y-20">
        {featuredProjects.map((project) => (
          <FeatureProj key={project.name} data={project} />
        ))}
      </ul>
      <div ref={inViewRef2} className="space-y-6 mb-12 md:mb-16">
        <div className="relative isolate w-fit mx-auto">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 sm:-inset-x-8 -inset-y-4 -z-10 about-text-halo"
          />
          <h2
            className={`opacity-0 text-2xl font-bold text-shade8 tracking-tighter text-center ${
              inView2 ? 'animateFadeinUp' : ''
            }`}>
            Other Notable Projects
          </h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularProjects.slice(0, 3).map((project) => (
            <RegularProj key={project.name} data={project} />
          ))}
          {showMore &&
            regularProjects
              .slice(3)
              .map((project) => (
                <RegularProj key={project.name} data={project} />
              ))}
        </ul>
        <div className="flex justify-center pt-2">
          <button
            type="button"
            className="btn-cta-secondary"
            onClick={() => setShowMore(!showMore)}>
            <span>{showMore ? 'Show Less' : 'Show More'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { skillCategories } from '../../constants';
import SkillItem from './SkillItem';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '../common/SectionHeader';

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  return (
    <section id="skills" className="mb-16 md:mb-24">
      <div className="min-h-[320px]" ref={ref}>
        <SectionHeader title="Skills" visible={inView} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10 lg:my-14">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              data-touch="true"
              className="transition-transform duration-200 hover:-translate-y-1 touch-active:-translate-y-1">
              <div
                data-touch="true"
                className={`skill-domain-card h-full flex flex-col justify-between rounded-xl border border-shade3/90 bg-shade0/95 dark:bg-shade1/90 backdrop-blur-sm p-6 opacity-0 ${
                  inView ? `animateFadeinUp ${category.delay}` : ''
                }`}>
                <div className="mb-5 pb-3.5 border-b border-shade2 flex items-baseline justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-blue">
                        {category.index}
                      </span>
                      <h3 className="text-xl font-bold text-shade8">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs font-mono text-shade5 mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <SkillItem
                      key={skill.name}
                      name={skill.name}
                      src={skill.src}
                      darkClass={skill.darkClass}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

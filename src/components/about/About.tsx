import React from 'react';
import portrait from '../../assets/portrait.jpg';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '../common/SectionHeader';
import ExtLink from '../common/ExtLink';

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });
  return (
    <section id="about" className="mb-16 md:mb-24">
      <div className="min-h-[400px]" ref={ref}>
        <div className="relative isolate">
          <SectionHeader title="About" visible={inView} />
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:gap-12 mt-10 md:mt-14">
            <div className="relative isolate flex-2 space-y-6 text-lg text-shade7 font-normal leading-relaxed">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-4 sm:-inset-x-10 -inset-y-10 -z-10 about-text-halo"
              />
              <p
                className={`opacity-0 ${
                  inView ? 'animateFadeinUp delay100' : ''
                }`}>
                I&apos;m a front-end software engineer at{' '}
                <ExtLink url="https://www.zoox.com" title="Zoox" />, where I
                build real-time visualization and monitoring interfaces for
                autonomous vehicle operations.
              </p>
              <p
                className={`opacity-0 ${
                  inView ? 'animateFadeinUp delay200' : ''
                }`}>
                Day to day, my work sits at the intersection of high-frequency
                data and interactive UI&mdash;streaming live C++ backend
                telemetry over WebSockets, rendering spatial 3D scenes in{' '}
                <strong className="font-semibold text-shade8">Three.js</strong>,
                and shipping applications with{' '}
                <strong className="font-semibold text-shade8">Vue.js</strong>,{' '}
                <strong className="font-semibold text-shade8">
                  TypeScript
                </strong>
                , and{' '}
                <strong className="font-semibold text-shade8">Bazel</strong> in
                a large-scale monorepo.
              </p>
              <p
                className={`opacity-0 ${
                  inView ? 'animateFadeinUp delay300' : ''
                }`}>
                Before moving into software, my career spanned three distinct
                chapters in hardware. At{' '}
                <ExtLink url="https://www.apple.com" title="Apple" />, I served
                as an engineering program manager on the power technology team,
                managing technology development for MagSafe and wireless
                charging across power delivery and safety architecture. Earlier
                at <ExtLink url="https://www.brocade.com" title="Brocade" />, I
                worked across NPI and production manufacturing&mdash;driving
                yield and throughput by root-causing diagnostic test failures,
                PCB assembly defects, and mechanical issues. And at medical
                device startup{' '}
                <ExtLink
                  url="https://www.crunchbase.com/organization/zyomyx-inc"
                  title="Zyomyx"
                />
                , I built out the prototyping lab as the sole engineer,
                designing and prototyping small precision plastic assemblies in
                3D CAD.
              </p>
              <p
                className={`opacity-0 ${
                  inView ? 'animateFadeinUp delay400' : ''
                }`}>
                Each of those roles added a different dimension&mdash;from
                scrappy zero-to-one physical design and factory-floor debugging
                to cross-functional execution at scale&mdash;and together they
                shape how I build software today: obsessive about reliability,
                performance, and translating complex physical systems into clear
                user experiences. Outside of work, you&apos;ll usually find me
                on the tennis court.
              </p>
            </div>
            <div
              className={`flex-1 p-4 md:pt-2 opacity-0 ${
                inView ? 'animateFadeinUp delay300' : ''
              }`}>
              <img
                data-touch="true"
                src={portrait}
                alt="sumedh's portrait"
                className="bg-shade0 contrast-95 hover:contrast-100 touch-active:contrast-100 shadow-start shadow-shade8 dark:shadow-shade3 rounded hover:shadow-finish hover:shadow-blue dark:hover:shadow-blue touch-active:shadow-finish touch-active:shadow-blue dark:touch-active:shadow-blue transition-all duration-200 max-w-[300px] md:max-w-full select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

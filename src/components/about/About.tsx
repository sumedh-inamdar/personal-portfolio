import React from 'react';
import portrait from '../../assets/portrait.jpg';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '../common/SectionHeader';
import ExtLink from '../common/ExtLink';

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35
  });
  return (
    <section id="about" className="mb-12 md:mb-16">
      <div className="min-h-[400px]" ref={ref}>
        {inView && (
          <div>
            <SectionHeader title="About" />
            <div className=" flex flex-col md:flex-row items-center space-y-6 md:space-y-0 mt-12 md:mt-16">
              <div className="flex-2 space-y-6 text-lg font-light leading-relaxed tracking-tight">
                <p className="animateFadeinUp delay100 opacity-0">
                  Hello! Welcome to my personal portfolio. My name is Sumedh and
                  I&apos;m a software engineer specializing in front-end
                  development. I currently build operational tooling at{' '}
                  <ExtLink url="https://www.zoox.com" title="Zoox" />,
                  developing visualization and monitoring tools for autonomous
                  vehicle operations.
                </p>
                <p className="animateFadeinUp delay100 opacity-0">
                  My technical focus includes building interactive web
                  applications with <strong>Vue.js</strong> and{' '}
                  <strong>TypeScript</strong>, integrating real-time data over
                  WebSocket connections with C++ backend services and rendering
                  3D scenes using <strong>Three.js</strong>. I work with REST
                  APIs, and utilize <strong>Bazel</strong> for managing builds,
                  deployments, and releases in large-scale monorepo
                  environments.
                </p>
                <p className="animateFadeinUp delay100 opacity-0">
                  Before transitioning to software engineering, I managed the
                  technical execution of MagSafe and wireless charging
                  technologies at{' '}
                  <ExtLink
                    url="https://www.apple.com"
                    title="a large corporation"
                  />
                  , engineered NPI products at{' '}
                  <ExtLink
                    url="https://www.brocade.com"
                    title="a networking hardware company"
                  />
                  , and developed prototypes at{' '}
                  <ExtLink
                    url="https://www.crunchbase.com/organization/zyomyx-inc"
                    title="a medical device startup"
                  />
                  . This diverse background gives me a unique perspective on
                  building software that bridges hardware and user experience.
                </p>
              </div>
              <div className="flex-1 p-4 animateFadeinUp delay200 opacity-0">
                <img
                  src={portrait}
                  alt="sumedh's portrait"
                  className="opacity-75 hover:opacity-100 shadow-start shadow-shade8 rounded hover:shadow-finish hover:shadow-blue transition-all max-w-[300px] md:max-w-full"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

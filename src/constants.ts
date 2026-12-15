import typescriptLogo from './assets/brandIcons/typescript.svg';
import reactLogo from './assets/brandIcons/react.svg';
import vuejsLogo from './assets/brandIcons/vuejs.svg';
import threejsLogo from './assets/brandIcons/threejs.svg';
import bazelLogo from './assets/brandIcons/bazel.svg';
import jestLogo from './assets/brandIcons/jest.svg';
import webpackLogo from './assets/brandIcons/webpack.svg';
import gitLogo from './assets/brandIcons/git.svg';
import firebaseLogo from './assets/brandIcons/Firebase_Logo_Logomark.svg';
import tennsCentrlClip from './assets/projectClips/clipOneH264.m4v';
import cvMakerClip from './assets/projectClips/clipTwoH264.m4v';
import battleshipClip from './assets/projectClips/clipThreeH264.m4v';
import tennsCentrlPoster from './assets/projectClips/shoppingCartScreenshot.jpg';
import cvMakerPoster from './assets/projectClips/cvMakerScreenshot.jpg';
import battleshipPoster from './assets/projectClips/battleship_screenshot.jpg';
import mongodb from './assets/brandIcons/mongodb.svg';
import nodejs from './assets/brandIcons/nodejs.svg';
import expressjs from './assets/brandIcons/expressjs.svg';
import tailwindcssLogo from './assets/brandIcons/tailwindcss.svg';
import html5Logo from './assets/brandIcons/html5.svg';
import webglLogo from './assets/brandIcons/webgl.svg';
import websocketsLogo from './assets/brandIcons/websockets.svg';
import apiLogo from './assets/brandIcons/api.svg';

import { BuildMode } from './components/common/BuildBadge';

export const navConfig = [
  {
    name: 'About',
    url: '#about',
    delay: 'delay200'
  },
  {
    name: 'Skills',
    url: '#skills',
    delay: 'delay400'
  },
  {
    name: 'Projects',
    url: '#projects',
    delay: 'delay600'
  },
  {
    name: 'Contact',
    url: '#contact',
    delay: 'delay800'
  }
];

export interface SkillItemData {
  name: string;
  src: string;
  darkClass?: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  delay: string;
  skills: SkillItemData[];
}

export const skillCategories: SkillCategory[] = [
  {
    index: '01',
    title: 'Frontend & UI Architecture',
    subtitle: 'Component systems & state',
    delay: 'delay0',
    skills: [
      { name: 'TypeScript / JS', src: typescriptLogo },
      { name: 'Vue.js', src: vuejsLogo },
      { name: 'React', src: reactLogo },
      { name: 'Tailwind CSS', src: tailwindcssLogo },
      { name: 'HTML5 & CSS3', src: html5Logo }
    ]
  },
  {
    index: '02',
    title: '3D & Real-Time Systems',
    subtitle: 'Telemetry & spatial rendering',
    delay: 'delay100',
    skills: [
      { name: 'Three.js', src: threejsLogo, darkClass: 'dark:invert' },
      { name: 'WebGL / Canvas', src: webglLogo },
      { name: 'WebSockets', src: websocketsLogo },
      { name: 'REST APIs', src: apiLogo }
    ]
  },
  {
    index: '03',
    title: 'Backend & Cloud Services',
    subtitle: 'APIs, persistence & hosting',
    delay: 'delay200',
    skills: [
      { name: 'Node.js', src: nodejs, darkClass: 'dark:brightness-150' },
      { name: 'Express', src: expressjs, darkClass: 'dark:invert' },
      { name: 'Firebase', src: firebaseLogo },
      { name: 'MongoDB', src: mongodb, darkClass: 'dark:brightness-125' }
    ]
  },
  {
    index: '04',
    title: 'Build, Testing & Tooling',
    subtitle: 'Monorepo & quality pipelines',
    delay: 'delay300',
    skills: [
      { name: 'Bazel', src: bazelLogo },
      { name: 'Webpack', src: webpackLogo },
      { name: 'Jest / RTL', src: jestLogo },
      { name: 'Git', src: gitLogo }
    ]
  }
];

export const featuredProjects: Array<{
  clip: string;
  poster: string;
  name: string;
  year: string;
  buildMode: BuildMode;
  description: string;
  tech: string[];
  link: string;
  github: string;
}> = [
  {
    clip: tennsCentrlClip,
    poster: tennsCentrlPoster,
    name: 'TENNS CENTRL',
    year: '2022',
    buildMode: 'hand-crafted',
    description:
      'Fictional tennis shop site where a user can browse through merchandise across different pages, add / delete items, and proceed to a checkout page.',
    tech: [
      'React',
      'React Router',
      'Context API',
      'React Testing Library',
      'Intersection Observer API',
      'Tailwind CSS',
      'CSS Animations'
    ],
    link: 'https://sumedh-inamdar.github.io/shopping-cart/',
    github: 'https://github.com/sumedh-inamdar/shopping-cart'
  },
  {
    clip: cvMakerClip,
    poster: cvMakerPoster,
    name: 'CV Maker',
    year: '2022',
    buildMode: 'hand-crafted',
    description:
      'CV creator that allows user to add / delete / update jobs, education, skills, and their profile. User can then export their CV as a PDF.',
    tech: ['React', 'ReactToPrint (PDF export)', 'React Calendar'],
    link: 'https://sumedh-inamdar.github.io/cv-application/',
    github: 'https://github.com/sumedh-inamdar/cv-application'
  },
  {
    clip: battleshipClip,
    poster: battleshipPoster,
    name: 'Battleship',
    year: '2022',
    buildMode: 'hand-crafted',
    description:
      'Classic Battleship game where users place ships and take turns placing attacks on their opponents board.',
    tech: [
      'Test Driven Development (TDD)',
      'Jest',
      'Algorithms',
      'Pure Functions'
    ],
    link: 'https://sumedh-inamdar.github.io/battleship/',
    github: 'https://github.com/sumedh-inamdar/battleship'
  }
];

export const regularProjects: Array<{
  name: string;
  year: string;
  buildMode: BuildMode;
  description: string;
  tech: string[];
  link: string;
  github: string;
  delay?: string;
}> = [
  {
    name: 'SpiceCard',
    year: '2022',
    buildMode: 'hand-crafted',
    description:
      'Memory card game built using React Hooks. User must select unique cards each turn (max of 12) to test their memory.',
    tech: ['React', 'React Hooks', 'CSS'],
    link: 'https://sumedh-inamdar.github.io/memory-card/',
    github: 'https://github.com/sumedh-inamdar/memory-card',
    delay: 'delay0'
  },
  {
    name: 'Weather App',
    year: '2022',
    buildMode: 'hand-crafted',
    description:
      'Provides real-time weather information of user supplied location using the OpenWeather API',
    tech: ['Async JS', 'APIs'],
    link: 'https://sumedh-inamdar.github.io/weather-app/',
    github: 'https://github.com/sumedh-inamdar/weather-app',
    delay: 'delay100'
  },
  {
    name: 'Tacklist',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'To-do list application encompassing JS OOP common principles / best practices. Layout and design inspired by Todoist (todoist.com)',
    tech: ['Vanilla JS', 'SOLID principles'],
    link: 'https://sumedh-inamdar.github.io/Todo-List/',
    github: 'https://github.com/sumedh-inamdar/Todo-List',
    delay: 'delay200'
  },
  {
    name: 'Tic Tac Toe',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'User playable against computer or human. Minimax AI algorithm chosen for shortest depth.',
    tech: ['Factory Functions', 'Module Patterns'],
    link: 'https://sumedh-inamdar.github.io/tic-tac-toe/',
    github: 'https://github.com/sumedh-inamdar/tic-tac-toe',
    delay: 'delay0'
  },
  {
    name: 'Library',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'Library web app that allows user to add, delete and modify books in a viewable library',
    tech: ['Vanilla JS', 'localStorage'],
    link: 'https://sumedh-inamdar.github.io/library/',
    github: 'https://github.com/sumedh-inamdar/library',
    delay: 'delay100'
  },
  {
    name: 'Calculator',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'Supports basic operators + exponents, factorials, percent calc, negation. Multi display and full keyboard support.',
    tech: ['Vanilla JS', 'CSS', 'HTML'],
    link: 'https://sumedh-inamdar.github.io/calculator/',
    github: 'https://github.com/sumedh-inamdar/calculator',
    delay: 'delay200'
  },
  {
    name: 'Etch-A-Sketch',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'User hovers cursor to fill in cells that become darker with every pass. Grid resolution adjustable.',
    tech: ['Vanilla JS', 'CSS', 'HTML'],
    link: 'https://sumedh-inamdar.github.io/etch-a-sketch/',
    github: 'https://github.com/sumedh-inamdar/etch-a-sketch',
    delay: 'delay0'
  },
  {
    name: 'Ultimate RPS',
    year: '2021',
    buildMode: 'hand-crafted',
    description:
      'Rock Paper Scissors played against the computer. First to five wins.',
    tech: ['Vanilla JS', 'CSS', 'HTML'],
    link: 'https://sumedh-inamdar.github.io/rock-paper-scissors/',
    github: 'https://github.com/sumedh-inamdar/rock-paper-scissors',
    delay: 'delay100'
  }
];

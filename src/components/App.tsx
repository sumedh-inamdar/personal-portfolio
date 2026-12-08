import React from 'react';
import Header from './header/Header';
import Main from './main/Main';
import About from './about/About';
import Skills from './skills/Skills';
import Projects from './projects/Projects';
import Contact from './contact/Contact';
import Footer from './footer/Footer';
import TelemetryScene from './main/TelemetryScene';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getFirebaseConfig } from '../firebase-config';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <TelemetryScene />
      <div className="relative z-10">
        <Header />
        <Main>
          <About />
          <Skills />
          <Projects />
          <Contact />
        </Main>
        <Footer />
      </div>
    </div>
  );
}

const firebaseAppConfig = getFirebaseConfig();
const app = initializeApp(firebaseAppConfig);

function isLocalNetworkHost(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.startsWith('10.') ||
    hostname.startsWith('192.168.') ||
    hostname.endsWith('.local')
  );
}

if (typeof window !== 'undefined') {
  const { hostname } = window.location;

  if (hostname === 'localhost') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }

  // Only initialize App Check & Analytics on authorized hosts (skip raw LAN IPs)
  if (!isLocalNetworkHost(hostname) || hostname === 'localhost') {
    try {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(
          '6LfuajssAAAAAKjKDaGXN-lizm6Dbo6L6n4sH0IH'
        ),
        isTokenAutoRefreshEnabled: true
      });
    } catch {
      // Ignore App Check initialization errors in restricted browsers
    }
  }

  if (!isLocalNetworkHost(hostname)) {
    isSupported()
      .then((supported) => {
        if (supported) getAnalytics(app);
      })
      .catch(() => {
        // Ignore analytics blocks (Safari ITP / content blockers)
      });
  }
}

export const db = getFirestore(app);

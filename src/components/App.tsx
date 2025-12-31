import React from 'react';
import Header from './header/Header';
import Main from './main/Main';
import About from './about/About';
import Skills from './skills/Skills';
import Projects from './projects/Projects';
import Contact from './contact/Contact';
import Footer from './footer/Footer';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getFirebaseConfig } from '../firebase-config';
import { getAnalytics } from 'firebase/analytics';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';

export default function App() {
  return (
    <div>
      <Header />
      <Main>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </Main>
      <Footer />
    </div>
  );
}

const firebaseAppConfig = getFirebaseConfig();
const app = initializeApp(firebaseAppConfig);

// Enable debug mode for local development - REMOVE before deploying to production!
if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider('6LfuajssAAAAAKjKDaGXN-lizm6Dbo6L6n4sH0IH'),
  isTokenAutoRefreshEnabled: true
});

export const db = getFirestore(app);
export const analytics = getAnalytics(app);

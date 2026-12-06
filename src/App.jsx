import { useCallback, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Services from './components/Services/Services';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import './App.css';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isIntroDone, setIsIntroDone] = useState(false);

  const handleWelcomeHandoff = useCallback(() => {
    setIsIntroDone(true);
  }, []);

  const handleWelcomeComplete = useCallback(() => {
    setShowWelcome(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-intro', isIntroDone ? 'ready' : 'playing');
  }, [isIntroDone]);

  return (
    <>
      {showWelcome && (
        <WelcomeScreen
          onHandoff={handleWelcomeHandoff}
          onComplete={handleWelcomeComplete}
        />
      )}
      <Header />
      <main>
        <Hero isReady={isIntroDone} />
        <Projects />
        <Experience />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

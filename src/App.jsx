import { MotionProvider, useMotion } from './hooks/motion.jsx';
import useSiteEffects from './hooks/useSiteEffects.js';
import ScrollVideo from './components/ScrollVideo.jsx';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Vision from './components/Vision.jsx';
import Messages from './components/Messages.jsx';
import About from './components/About.jsx';
import Arts from './components/Arts.jsx';
import Gallery from './components/Gallery.jsx';
import Band from './components/Band.jsx';
import Committee from './components/Committee.jsx';
import Social from './components/Social.jsx';
import Footer from './components/Footer.jsx';

function Site() {
  const { reduced } = useMotion();
  useSiteEffects(reduced);
  return (
    <>
      <a className="skip" href="#vision">Skip to Content</a>
      <div className="progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <ScrollVideo />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Vision />
        <Messages />
        <Arts />
        <Gallery />
        <Band />
        <Committee />
        <Social />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <Site />
    </MotionProvider>
  );
}

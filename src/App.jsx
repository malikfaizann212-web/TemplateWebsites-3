import "locomotive-scroll/dist/locomotive-scroll.css";

import { AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { LocomotiveScrollProvider } from "react-locomotive-scroll";
import { ThemeProvider } from "styled-components";

import Loader from "./components/Loader";
import ScrollTriggerProxy from "./components/ScrollTriggerProxy";
import About from "./sections/About";
import Footer from "./sections/Footer";
import Home from "./sections/Home";
import Marquee from "./sections/Marquee";
import NewArrival from "./sections/NewArrival";
import Shop from "./sections/Shop";
import GlobalStyles from "./styles/GlobalStyles";
import { dark } from "./styles/Themes";

function App() {
  const containerRef = useRef(null);
  const [Loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <GlobalStyles />
      <ThemeProvider theme={dark}>
        <LocomotiveScrollProvider
          options={{
            smooth: true,
            multiplier: 0.55, // Gentle, controlled scroll speed
            lerp: 0.05, // Smooth gradual momentum damping
            firefoxMultiplier: 35,
            touchMultiplier: 1.2,
            smartphone: {
              smooth: true,
              multiplier: 0.65,
            },
            tablet: {
              smooth: true,
              multiplier: 0.65,
            },
          }}
          watch={[]}
          containerRef={containerRef}
        >
          <AnimatePresence>
            {!Loaded && <Loader key="loader" />}
          </AnimatePresence>
          <main className="App" data-scroll-container ref={containerRef}>
            <ScrollTriggerProxy />
            <Home key="home" />
            <About key="about" />
            <Shop key="Shop" />
            <Marquee key="marquee" />
            <NewArrival key="new arrival" />
            <Footer key="Footer" />
          </main>
        </LocomotiveScrollProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
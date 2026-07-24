import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useLayoutEffect, useRef } from 'react';
import styled from 'styled-components';

import img1 from '../assets/Images/11.webp';
import img2 from '../assets/Images/12.webp';
import img3 from '../assets/Images/13.webp';
import img4 from '../assets/Images/14.webp';

const Section = styled.section`
  min-height: 100vh;
  width: 100%;
  margin: 0 auto;

  display: flex;
  justify-content: center;
  align-items: center;

  position: relative;
  background-color: #050816;
`;

const Overlay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 30vw;
  height: 90vh;
  box-shadow: 0 0 0 5vw #050816;
  border: 1px solid rgba(56, 189, 248, 0.4);
  border-radius: 16px;

  z-index: 11;

  @media (max-width: 70em) {
    width: 40vw;
    height: 80vh;
  }

  @media (max-width: 64em) {
    width: 50vw;
    box-shadow: 0 0 0 60vw #050816;
    height: 80vh;
  }
  @media (max-width: 48em) {
    width: 60vw;
    height: 80vh;
  }
  @media (max-width: 30em) {
    width: 80vw;
    height: 60vh;
  }
`;

const Container = styled.div`
  position: absolute;
  top: 0%;
  left: 50%;
  transform: translate(-50%, 0%);
  width: 25vw;
  height: auto;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media (max-width: 64em) {
    width: 30vw;
  }
  @media (max-width: 48em) {
    width: 40vw;
  }
  @media (max-width: 30em) {
    width: 60vw;
  }
`;

const Title = styled(motion.h1)`
  font-size: ${(props) => props.theme.fontxl};
  font-family: 'Kaushan Script', sans-serif;
  font-weight: 300;
  color: rgba(56, 189, 248, 0.35);
  text-shadow: 0 0 10px rgba(56, 189, 248, 0.3);

  position: absolute;
  top: 2rem;
  left: 3rem;
  z-index: 1;
  pointer-events: none;

  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontlg};
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontmd};
  }
`;

const Text = styled.div`
  width: 22%;
  font-size: ${(props) => props.theme.fontmd};
  font-weight: 300;
  line-height: 1.6;
  color: #94A3B8;
  position: absolute;
  padding: 2rem;
  top: 6rem;
  right: 3rem;
  z-index: 11;

  strong {
    color: #F8FAFC;
    font-weight: 600;
  }

  @media (max-width: 48em) {
    display: none;
  }
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 5rem 0;

  h2 {
    font-size: 1.2rem;
    font-weight: 600;
    color: #F8FAFC;
    margin-top: 1rem;
    letter-spacing: 0.05em;
  }

  img {
    width: 100%;
    height: auto;
    z-index: 5;
    border-radius: 12px;
    border: 1px solid rgba(139, 92, 246, 0.3);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  }
`;

const Photos = ({ img, name }) => {
  return (
    <Item>
      <img width="400" height="600" src={img} alt={name} />
      <h2>{name}</h2>
    </Item>
  );
};

const NewArrival = () => {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);
  const ScrollingRef = useRef(null);

  useLayoutEffect(() => {
    let element = ref.current;
    let scrollingElement = ScrollingRef.current;

    if (!element || !scrollingElement) return;

    let t1 = gsap.timeline();
    const timer = setTimeout(() => {
      let mainHeight = scrollingElement.scrollHeight;
      element.style.height = `calc(${mainHeight / 4}px)`;
      t1.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: 'bottom+=100% top-=100%',
          scroller: '.App',
          scrub: 1.5,
          pin: true,
        },
        ease: 'none',
      });

      t1.fromTo(
        scrollingElement,
        {
          y: '0',
        },
        {
          y: '-100%',
          scrollTrigger: {
            trigger: scrollingElement,
            start: 'top top',
            end: 'bottom top',
            scroller: '.App',
            scrub: 1.5,
          },
        },
      );

      ScrollTrigger.refresh();
    }, 1000);
    ScrollTrigger.refresh();

    return () => {
      clearTimeout(timer);
      t1.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <Section ref={ref} id="fixed-target" className="new-arrival">
      <Overlay />

      <Title
        data-scroll
        data-scroll-speed="-2"
        data-scroll-direction="horizontal"
      >
        Workflow Showcase
      </Title>

      <Container ref={ScrollingRef}>
        <Photos img={img1} name="Lead Qualifier Node" />
        <Photos img={img2} name="Smart Support Engine" />
        <Photos img={img3} name="Calendar Sync Automation" />
        <Photos img={img4} name="Enterprise CRM Pipeline" />
      </Container>

      <Text data-scroll data-scroll-speed="-4">
        Discover our latest deployment of <strong>production-ready AI automation workflows</strong> built for modern enterprises.
        <br />
        <br />
        Each workflow integrates structured LLM reasoning, trigger webhooks, API connectors, and failsafe fallbacks across email, CRM, communication tools, and databases.
        <br />
        <br />
        Experience seamless end-to-end operational speed with <strong>Nexus AI Studio</strong>.
      </Text>
    </Section>
  );
};

export default NewArrival;
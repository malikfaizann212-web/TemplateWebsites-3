import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef } from "react";
import styled from "styled-components";

import img1 from "../assets/Images/1.webp";
import img2 from "../assets/Images/2.webp";
import img3 from "../assets/Images/3.webp";
import img4 from "../assets/Images/4.webp";
import img5 from "../assets/Images/5.webp";
import img6 from "../assets/Images/6.webp";
import img7 from "../assets/Images/7.webp";
import img8 from "../assets/Images/8.webp";
import img9 from "../assets/Images/9.webp";
import img10 from "../assets/Images/10.webp";

const Section = styled(motion.section)`
  min-height: 100vh;
  height: auto;
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  position: relative;
  background-color: #050816;
`;

const Left = styled.div`
  width: 35%;
  background-color: #0B1020;
  color: ${(props) => props.theme.text};
  border-right: 1px solid rgba(56, 189, 248, 0.2);

  min-height: 100vh;
  z-index: 10;

  position: fixed;
  left: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 4rem 3.5rem;

  p {
    font-size: ${(props) => props.theme.fontlg};
    font-weight: 300;
    width: 100%;
    margin: 0;
    line-height: 1.6;
    color: #94A3B8;

    strong {
      color: #38BDF8;
      font-weight: 600;
    }
  }

  @media (max-width: 64em) {
    padding: 3rem 2rem;
    p {
      font-size: ${(props) => props.theme.fontmd};
    }
  }

  @media (max-width: 48em) {
    width: 40%;
    padding: 2rem 1.5rem;
    p {
      font-size: ${(props) => props.theme.fontsm};
    }
  }
  @media (max-width: 30em) {
    p {
      font-size: ${(props) => props.theme.fontxs};
    }
  }
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontxxxl};
  font-family: "Kaushan Script", sans-serif;
  font-weight: 300;
  color: #38BDF8;
  text-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
  margin-bottom: 2rem;
  line-height: 1.1;

  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxxl};
    margin-bottom: 1.5rem;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxl};
    margin-bottom: 1rem;
  }
`;

const Right = styled.div`
  position: absolute;
  left: 35%;
  padding-left: 20%;
  background-color: #050816;
  min-height: 100vh;

  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

const Item = styled(motion.div)`
  display: inline-block;
  width: 22rem;
  margin-right: 6rem;
  position: relative;

  .image-wrapper {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid rgba(56, 189, 248, 0.3);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
    transition: all 0.3s ease;
  }

  &:hover .image-wrapper {
    border-color: #38BDF8;
    box-shadow: 0 0 25px rgba(56, 189, 248, 0.4);
    transform: translateY(-5px);
  }

  img {
    width: 100%;
    height: auto;
    display: block;
    cursor: pointer;
  }

  h1 {
    font-size: 1.25rem;
    font-weight: 600;
    text-align: center;
    cursor: pointer;
    margin-top: 1.2rem;
    color: #F8FAFC;
    letter-spacing: 0.02em;
    transition: color 0.3s ease;
  }

  &:hover h1 {
    color: #38BDF8;
  }

  @media (max-width: 48em) {
    width: 16rem;
    margin-right: 4rem;
  }
`;

const Product = ({ img, title = "" }) => {
  const scrollToContact = () => {
    const elem = document.querySelector("#footer");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Item
      initial={{ filter: "grayscale(80%)", opacity: 0.8 }}
      whileInView={{ filter: "grayscale(0%)", opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false, amount: "all" }}
      onClick={scrollToContact}
    >
      <div className="image-wrapper">
        <img width="400" height="600" src={img} alt={title} />
      </div>
      <h1>{title}</h1>
    </Item>
  );
};

const Shop = () => {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);
  const Horizontalref = useRef(null);

  useLayoutEffect(() => {
    let element = ref.current;
    let scrollingElement = Horizontalref.current;

    if (!element || !scrollingElement) return;

    let pinWrapWidth = scrollingElement.offsetWidth;
    let t1 = gsap.timeline();

    const timer = setTimeout(() => {
      t1.to(element, {
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App",
          scrub: 1.5,
          pin: true,
        },
        height: `${scrollingElement.scrollWidth}px`,
        ease: "none",
      });

      t1.to(scrollingElement, {
        scrollTrigger: {
          trigger: scrollingElement,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App",
          scrub: 1.5,
        },
        x: -pinWrapWidth,
        ease: "none",
      });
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
    <Section ref={ref} id="shop">
      <Left>
        <Title data-scroll data-scroll-speed="-1">
          AI Systems
        </Title>
        <p>
          <strong>Nexus AI Studio</strong> engineers custom AI automation systems designed to streamline operations, eliminate repetitive friction, and scale customer engagement effortlessly.
          <br /> <br />
          From <strong>AI Lead Capture Assistants</strong> to automated CRM synchronization and 24/7 support agents, our systems operate around the clock with zero downtime and precision execution.
        </p>
      </Left>
      <Right data-scroll ref={Horizontalref}>
        <Product img={img1} title="AI Lead Capture Assistant" />
        <Product img={img2} title="AI Customer Support Chatbot" />
        <Product img={img3} title="Automated Booking System" />
        <Product img={img4} title="CRM Follow-Up Automation" />
        <Product img={img5} title="Internal Operations Assistant" />
        <Product img={img6} title="AI Sales Assistant" />
        <Product img={img7} title="Multi-Channel Dispatcher" />
        <Product img={img8} title="Data Intelligence Engine" />
        <Product img={img9} title="Voice AI Telephony Agent" />
        <Product img={img10} title="Enterprise AI Core" />
      </Right>
    </Section>
  );
};

export default Shop;
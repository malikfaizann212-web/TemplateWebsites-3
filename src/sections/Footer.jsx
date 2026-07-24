import { motion } from "framer-motion";
import React from "react";
import { useLocomotiveScroll } from "react-locomotive-scroll";
import styled from "styled-components";

import Logo from "../assets/Svgs/star_white_48dp.svg";

const Section = styled.section`
  min-height: 100vh;
  width: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow-x: hidden;

  background-color: #050816;
  color: ${(props) => props.theme.text};

  position: relative;
  padding: 4rem 0 2rem 0;
`;

const LogoContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  img {
    width: 6vw;
    min-width: 60px;
    height: auto;
    filter: drop-shadow(0 0 15px rgba(56, 189, 248, 0.6));
  }

  h3 {
    font-family: "Kaushan Script", sans-serif;
    font-size: ${(props) => props.theme.fontxxl};
    background: linear-gradient(135deg, #FFFFFF 0%, #38BDF8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-top: 1rem;

    @media (max-width: 48em) {
      font-size: ${(props) => props.theme.fontxl};
    }
  }

  p.tagline {
    font-size: ${(props) => props.theme.fontmd};
    color: #94A3B8;
    margin-top: 0.5rem;
    letter-spacing: 0.05em;
    text-align: center;
  }
`;

const ContactCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2.5rem 0 1rem 0;
  padding: 2rem 3rem;
  background: rgba(11, 16, 32, 0.8);
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 20px;
  backdrop-filter: blur(12px);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);

  .info-grid {
    display: flex;
    gap: 3rem;
    margin-bottom: 1.5rem;

    @media (max-width: 48em) {
      flex-direction: column;
      gap: 1rem;
      text-align: center;
    }
  }

  .info-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    span.label {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #38BDF8;
      margin-bottom: 0.25rem;
    }

    a, span.value {
      font-size: 1.1rem;
      font-weight: 600;
      color: #F8FAFC;
      transition: color 0.3s ease;

      &:hover {
        color: #38BDF8;
      }
    }
  }
`;

const CallButton = styled.a`
  display: inline-block;
  padding: 0.9rem 2.5rem;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #050816;
  background: linear-gradient(135deg, #38BDF8 0%, #8B5CF6 100%);
  border-radius: 50px;
  box-shadow: 0 0 25px rgba(56, 189, 248, 0.4);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 0 35px rgba(139, 92, 246, 0.6);
    color: #FFFFFF;
  }
`;

const FooterComponent = styled(motion.footer)`
  width: 80vw;

  @media (max-width: 48em) {
    width: 90vw;
  }

  ul {
    list-style: none;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin: 2rem 0;
    padding: 0 1rem;
    border-top: 1px solid rgba(56, 189, 248, 0.2);
    border-bottom: 1px solid rgba(56, 189, 248, 0.2);

    @media (max-width: 48em) {
      justify-content: center;
    }
  }

  li {
    padding: 1.5rem 2rem;
    font-size: ${(props) => props.theme.fontmd};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 600;
    color: #94A3B8;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.1);
      color: #38BDF8;
    }

    @media (max-width: 48em) {
      padding: 1rem;
      font-size: ${(props) => props.theme.fontsm};
    }
  }
`;

const Bottom = styled.div`
  padding: 1rem 0;
  margin: 0 4rem;
  font-size: ${(props) => props.theme.fontmd};
  color: #94A3B8;

  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 80vw;

  @media (max-width: 64em) {
    flex-direction: column;
    gap: 0.5rem;
    justify-content: center;
    text-align: center;
    span {
      transform: none !important;
    }
  }

  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontsm};
  }
`;

const Footer = () => {
  const { scroll } = useLocomotiveScroll();

  const handleScroll = (id) => {
    let elem = document.querySelector(id);
    if (!elem) return;
    if (scroll) {
      scroll.scrollTo(elem, {
        offset: "-100",
        duration: "2000",
        easing: [0.25, 0.0, 0.35, 1.0],
      });
    } else {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="footer">
      <LogoContainer>
        <img
          width="120"
          height="120"
          src={Logo}
          alt="Nexus AI Studio"
          data-scroll
          data-scroll-speed="2"
        />
        <h3 data-scroll data-scroll-speed="-1">
          Nexus AI Studio
        </h3>
        <p className="tagline">Intelligent Automation for Modern Businesses</p>
      </LogoContainer>

      <ContactCard>
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Email Us</span>
            <a href="mailto:hello@nexusai.studio">hello@nexusai.studio</a>
          </div>
          <div className="info-item">
            <span className="label">Call Us</span>
            <a href="tel:5552038891">(555) 203-8891</a>
          </div>
          <div className="info-item">
            <span className="label">Location</span>
            <span className="value">Remote / Global</span>
          </div>
        </div>
        <CallButton href="mailto:hello@nexusai.studio?subject=Strategy%20Call%20Request">
          Book a Strategy Call
        </CallButton>
      </ContactCard>

      <FooterComponent
        initial={{ y: "100px", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.2 }}
      >
        <ul>
          <li aria-hidden="true" onClick={() => handleScroll("#home")}>
            Home
          </li>
          <li aria-hidden="true" onClick={() => handleScroll("#shop")}>
            Solutions
          </li>
          <li aria-hidden="true" onClick={() => handleScroll("#process")}>
            Process
          </li>
          <li aria-hidden="true" onClick={() => handleScroll(".new-arrival")}>
            Showcase
          </li>
          <li aria-hidden="true" onClick={() => handleScroll(".about")}>
            About
          </li>
          <li aria-hidden="true" onClick={() => handleScroll("#footer")}>
            Contact
          </li>
        </ul>
        <Bottom>
          <span
            data-scroll
            data-scroll-speed="2"
            data-scroll-direction="horizontal"
          >
            &copy; {new Date().getFullYear()} Nexus AI Studio. All Rights Reserved.
          </span>
          <span
            data-scroll
            data-scroll-speed="-2"
            data-scroll-direction="horizontal"
          >
            Intelligent Automation for Modern Businesses.
          </span>
        </Bottom>
      </FooterComponent>
    </Section>
  );
};

export default Footer;
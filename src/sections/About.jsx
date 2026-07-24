import React from "react";
import styled from "styled-components";

import img1 from "../assets/Images/1.webp";
import img2 from "../assets/Images/2.webp";
import img3 from "../assets/Images/3.webp";

const Section = styled.section`
  min-height: 100vh;
  width: 80vw;
  margin: 0 auto;

  position: relative;

  display: flex;
  @media (max-width: 48em) {
    width: 90vw;
  }

  @media (max-width: 30em) {
    width: 100vw;
  }
`;

const Left = styled.div`
  width: 50%;
  font-size: ${(props) => props.theme.fontlg};
  font-weight: 300;
  position: relative;
  z-index: 10;
  margin-top: 22%;
  line-height: 1.6;
  color: #F8FAFC;

  h3 {
    font-size: 1.9rem;
    font-weight: 700;
    color: #38BDF8;
    margin-bottom: 1.5rem;
    line-height: 1.2;
    text-transform: none;
    letter-spacing: normal;
  }

  p {
    margin-bottom: 1.2rem;
    color: #94A3B8;
  }

  strong {
    color: #F8FAFC;
    font-weight: 600;
  }

  @media (max-width: 64em) {
    width: 85%;

    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) !important;
    margin: 0 auto;

    padding: 2rem;
    font-weight: 400;

    backdrop-filter: blur(12px);
    background-color: rgba(11, 16, 32, 0.85);
    border: 1px solid rgba(56, 189, 248, 0.3);
    border-radius: 20px;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontmd};
  }
  @media (max-width: 30em) {
    font-size: ${(props) => props.theme.fontsm};
    padding: 1.5rem;
    width: 85%;
  }
`;

const Right = styled.div`
  width: 50%;
  position: relative;

  img {
    width: 100%;
    height: auto;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  }

  .small-img-1 {
    width: 42%;
    position: absolute;
    right: 95%;
    bottom: 10%;
    border: 1px solid rgba(56, 189, 248, 0.4);
  }
  .small-img-2 {
    width: 42%;
    position: absolute;
    left: 80%;
    top: 25%;
    border: 1px solid rgba(139, 92, 246, 0.4);
  }
  @media (max-width: 64em) {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 100%;
      height: 100vh;
      object-fit: cover;
    }

    .small-img-1 {
      width: 32%;
      height: auto;
      left: 5%;
      bottom: 10%;
    }
    .small-img-2 {
      width: 32%;
      height: auto;

      position: absolute;
      left: 62%;
      bottom: 20%;
    }
  }
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontBig};
  font-family: "Kaushan Script", sans-serif;
  font-weight: 300;
  color: rgba(56, 189, 248, 0.08);

  position: absolute;
  top: 1rem;
  left: 0%;
  z-index: 1;
  pointer-events: none;
  white-space: nowrap;

  span {
    display: inline-block;
  }

  @media (max-width: 64em) {
    font-size: ${(props) => `calc(${props.theme.fontBig} - 5vw)`};
    top: 0;
    left: 0%;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxxxl};
  }
`;

const About = () => {
  return (
    <Section id="fixed-target" className="about">
      <Title
        data-scroll
        data-scroll-speed="-2"
        data-scroll-direction="horizontal"
      >
        Strategy First
      </Title>
      <Left data-scroll data-scroll-sticky data-scroll-target="#fixed-target">
        <h3>Strategy first. Automation second.</h3>
        <p>
          We design AI systems around real business operations, not random tools. Every workflow starts by understanding the customer journey, repetitive tasks, and where automation creates real leverage.
        </p>
        <p>
          At <strong>Nexus AI Studio</strong>, we don&apos;t just deploy simple chatbots or static scripts. We build intelligent infrastructure tailored to your exact tech stack — seamlessly connecting lead capture, instant AI response, automated booking, CRM updates, and multi-channel follow-ups.
        </p>
        <p>
          Our human-in-the-loop engineering ensures every automated action feels personalized, reliable, and perfectly aligned with your business objectives.
        </p>
      </Left>

      <Right>
        <img width="400" height="600" src={img1} alt="Nexus Strategy Architecture" />
        <img
          width="400"
          height="600"
          className="small-img-1"
          src={img2}
          alt="AI Workflow Nodes"
          data-scroll
          data-scroll-speed="5"
        />
        <img
          width="400"
          height="600"
          className="small-img-2"
          src={img3}
          alt="Automation Matrix UI"
          data-scroll
          data-scroll-speed="-2"
        />
      </Right>
    </Section>
  );
};

export default About;
import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  min-height: 50vh;
  height: auto;
  width: 80vw;
  margin: 3rem auto;

  display: flex;
  justify-content: center;
  align-items: center;

  position: relative;

  @media (max-width: 48em){
    width: 90vw;
    margin: 2rem auto;
    min-height: 40vh;
  } 
`;

const Container = styled.div`
  min-height: 50vh;
  width: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.8rem;

  @media (max-width: 64em){
    justify-content: center;
  }
`;

const Banner = styled.h1`
  font-size: calc(1.2rem + 0.8vw);
  font-family: 'Kaushan Script', sans-serif;
  color: ${(props) => props.theme.text};
  white-space: nowrap;
  text-transform: uppercase;
  line-height: 1.2;

  @media (max-width: 70em){
    font-size: ${(props) => props.theme.fontxl};
  }
  @media (max-width: 48em){
    font-size: ${(props) => props.theme.fontlg};
    margin: 0.2rem 0;
  }
  @media (max-width: 30em){
    font-size: ${(props) => props.theme.fontmd};
  }

  span {
    display: block;
    background-color: #0B1020;
    color: #38BDF8;
    padding: 0.5rem 1.6rem;
    border: 1px solid rgba(56, 189, 248, 0.25);
    border-radius: 8px;
    box-shadow: 0 0 15px rgba(56, 189, 248, 0.08);
    letter-spacing: 0.05em;
  }
`;

const Marquee = () => {
  return (
    <Section id="process">
      <Container id="direction">
        <Banner>
          <span
            data-scroll
            data-scroll-direction="horizontal"
            data-scroll-speed="6"
            data-scroll-target="#direction"
          >
            AUTOMATION IS LEVERAGE
          </span>
        </Banner>
        <Banner data-scroll data-scroll-speed="-2" data-scroll-target="#direction">
          <span
            data-scroll
            data-scroll-direction="horizontal"
            data-scroll-speed="-5"
            data-scroll-target="#direction"
          >
            TO SCALE WITHOUT FRICTION
          </span>
        </Banner>
        <Banner>
          <span
            data-scroll
            data-scroll-direction="horizontal"
            data-scroll-speed="5"
            data-scroll-target="#direction"
          >
            BUILD AI SYSTEMS THAT WORK
          </span>
        </Banner>
        <Banner>
          <span
            data-scroll
            data-scroll-direction="horizontal"
            data-scroll-speed="-3"
            data-scroll-target="#direction"
          >
            WHILE YOU SLEEP
          </span>
        </Banner>
        <Banner data-scroll data-scroll-speed="5" data-scroll-target="#direction">
          <span
            data-scroll
            data-scroll-direction="horizontal"
            data-scroll-speed="5"
            data-scroll-target="#direction"
          >
            INTELLIGENT WORKFLOWS FOR MODERN BUSINESS.
          </span>
        </Banner>
      </Container>
    </Section>
  );
};

export default Marquee;
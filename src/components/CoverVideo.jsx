import { motion } from "framer-motion";
import React, { useEffect, useRef } from "react";
import styled from "styled-components";

const VideoContainer = styled.section`
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #050816;
`;

const CanvasBackground = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
`;

const DarkOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  background: radial-gradient(circle at center, rgba(5, 8, 22, 0.3) 0%, rgba(5, 8, 22, 0.9) 100%);
`;

const ContentBox = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.text};
  padding: 0 2rem;
  text-align: center;
`;

const LettersContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin-bottom: 0.5rem;

  h1 {
    font-family: "Kaushan Script", sans-serif;
    font-size: ${(props) => props.theme.fontBig};
    text-shadow: 0 0 30px rgba(56, 189, 248, 0.7);
    background: linear-gradient(180deg, #FFFFFF 30%, #38BDF8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;

    @media (max-width: 48em) {
      font-size: calc(3rem + 8vw);
    }
    @media (max-width: 30em) {
      font-size: calc(2.5rem + 6vw);
    }
  }
`;

const Tagline = styled(motion.h2)`
  font-size: ${(props) => props.theme.fontlg};
  font-family: "Sirin Stencil", sans-serif;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: #38BDF8;
  text-transform: uppercase;
  margin-bottom: 2rem;
  text-shadow: 0 0 12px rgba(56, 189, 248, 0.6);

  @media (max-width: 30em) {
    font-size: ${(props) => props.theme.fontsm};
    letter-spacing: 0.12em;
  }
`;

const HeroHeading = styled(motion.p)`
  font-size: calc(1.3rem + 1vw);
  font-weight: 700;
  max-width: 900px;
  line-height: 1.3;
  color: #F8FAFC;
  margin-bottom: 2.5rem;

  @media (max-width: 48em) {
    font-size: 1.25rem;
  }
`;

const CTAWrapper = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
  z-index: 10;
`;

const PrimaryCTA = styled.a`
  padding: 0.95rem 2.4rem;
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

const SecondaryCTA = styled.a`
  padding: 0.95rem 2.4rem;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #F8FAFC;
  background: rgba(11, 16, 32, 0.8);
  border: 1px solid rgba(56, 189, 248, 0.5);
  border-radius: 50px;
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    border-color: #38BDF8;
    background: rgba(56, 189, 248, 0.15);
    color: #38BDF8;
  }
`;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 2.8,
      staggerChildren: 0.15,
    },
  },
};

const letterN = {
  hidden: { opacity: 0, x: -140, y: -140, scale: 0.4, rotate: -25 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", damping: 14, stiffness: 80 },
  },
};

const letterE = {
  hidden: { opacity: 0, x: 140, y: -140, scale: 0.4, rotate: 25 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", damping: 14, stiffness: 80 },
  },
};

const letterX = {
  hidden: { opacity: 0, x: 0, y: 160, scale: 0.2, rotate: 45 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", damping: 12, stiffness: 90 },
  },
};

const letterU = {
  hidden: { opacity: 0, x: -140, y: 140, scale: 0.4, rotate: -20 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", damping: 14, stiffness: 80 },
  },
};

const letterS = {
  hidden: { opacity: 0, x: 140, y: 140, scale: 0.4, rotate: 20 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", damping: 14, stiffness: 80 },
  },
};

const fadeItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const CoverVideo = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const numParticles = Math.min(width > 768 ? 65 : 35, 85);
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? "#38BDF8" : "#8B5CF6",
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.25 - dist / 1500})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToSection = (id) => {
    const elem = document.querySelector(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <VideoContainer data-scroll>
      <CanvasBackground ref={canvasRef} />
      <DarkOverlay />

      <ContentBox variants={container} initial="hidden" animate="show">
        <LettersContainer>
          <motion.h1 variants={letterN} data-scroll data-scroll-delay="0.13" data-scroll-speed="4">
            N
          </motion.h1>
          <motion.h1 variants={letterE} data-scroll data-scroll-delay="0.09" data-scroll-speed="4">
            E
          </motion.h1>
          <motion.h1 variants={letterX} data-scroll data-scroll-delay="0.06" data-scroll-speed="4">
            X
          </motion.h1>
          <motion.h1 variants={letterU} data-scroll data-scroll-delay="0.04" data-scroll-speed="4">
            U
          </motion.h1>
          <motion.h1 variants={letterS} data-scroll data-scroll-delay="0.02" data-scroll-speed="4">
            S
          </motion.h1>
        </LettersContainer>

        <Tagline variants={fadeItem} data-scroll data-scroll-delay="0.04" data-scroll-speed="2">
          INTELLIGENT AUTOMATION STUDIO
        </Tagline>

        <HeroHeading variants={fadeItem}>
          Build an AI-Powered Business That Works While You Sleep
        </HeroHeading>

        <CTAWrapper variants={fadeItem}>
          <PrimaryCTA onClick={() => scrollToSection("#footer")}>
            Book a Strategy Call
          </PrimaryCTA>
          <SecondaryCTA onClick={() => scrollToSection("#shop")}>
            Explore AI Systems
          </SecondaryCTA>
        </CTAWrapper>
      </ContentBox>
    </VideoContainer>
  );
};

export default CoverVideo;

import React from 'react';
import styled from 'styled-components';
import Whitelist from './Whitelist';

const HeroContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  padding: 0 2rem;
`;

const Headline = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1rem;
`;

const Subheadline = styled.p`
  font-size: 1.5rem;
  max-width: 800px;
  margin-bottom: 2rem;
`;

const CTAContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center; /* Align items to handle different button heights */
`;

const PrimaryButton = styled.a`
  background-color: #61dafb;
  color: #000;
  padding: 1rem 2rem;
  border-radius: 5px;
  font-weight: bold;
  font-size: 1.2rem;
  &:hover {
    background-color: #fff;
  }
`;

const Hero = () => {
  return (
    <HeroContainer id="home">
      <Headline>Unlock the Future of On-Chain Finance: RWAs Meet DeFi</Headline>
      <Subheadline>
        Seamlessly trade tokenized stocks, lend, open perpetuals, and invest in Pre-IPOs—all on one platform. 24/7 liquidity, infinite potential.
      </Subheadline>
      <CTAContainer>
        <PrimaryButton href="#demo">Explore Demo</PrimaryButton>
        <Whitelist variant="secondary" />
      </CTAContainer>
    </HeroContainer>
  );
};

export default Hero;

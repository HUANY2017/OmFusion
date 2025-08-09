
import React from 'react';
import styled from 'styled-components';

const AboutContainer = styled.section`
  padding: 5rem 2rem;
  text-align: center;
  background-color: #1a1d24; /* Slightly lighter than the header for contrast */
`;

const Headline = styled.h2`
  font-size: 2.8rem;
  margin-bottom: 1.5rem;
  color: #fff;
`;

const Content = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #b0b8c4; /* Softer text color */
  max-width: 800px;
  margin: 0 auto 4rem auto;
`;

const CardsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap; /* Allow cards to wrap on smaller screens */
  margin-top: 2rem;
`;

const Card = styled.div`
  background-color: #282c34; /* Dark card background */
  padding: 2rem;
  border-radius: 10px;
  max-width: 300px;
  text-align: left;
  border: 1px solid #444;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: #61dafb; /* Accent color for the title */
  margin-bottom: 1rem;
`;

const CardDescription = styled.p`
  font-size: 1rem;
  color: #b0b8c4;
  line-height: 1.5;
`;

const About = () => {
  return (
    <AboutContainer id="about">
      <Headline>What is Omni Fusion?</Headline>
      <Content>
        Omni Fusion Protocol is pioneering the next era of on-chain finance by fusing Real World Assets (RWAs) with DeFi. Our platform eliminates market fragmentation, enabling seamless trading, lending, and derivatives for tokenized real assets like stocks and Pre-IPOs. Built for efficiency, compliance, and infinite liquidity.
      </Content>
      <CardsContainer>
        <Card>
          <CardTitle>Bridge Value</CardTitle>
          <CardDescription>Bridge TradFi and DeFi for trillions in untapped value.</CardDescription>
        </Card>
        <Card>
          <CardTitle>24/7 Markets</CardTitle>
          <CardDescription>Access global markets without barriers, anytime.</CardDescription>
        </Card>
        <Card>
          <CardTitle>Innovative Liquidity</CardTitle>
          <CardDescription>Powered by innovative liquidity engines for zero missed opportunities.</CardDescription>
        </Card>
      </CardsContainer>
    </AboutContainer>
  );
};

export default About;

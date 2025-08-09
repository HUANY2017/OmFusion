import React from 'react';
import styled from 'styled-components';

const FeaturesContainer = styled.section`
  padding: 5rem 2rem;
  text-align: center;
  background-color: #111; /* Darker background for variety */
`;

const Headline = styled.h2`
  font-size: 2.8rem;
  margin-bottom: 4rem; /* More space for the title */
  color: #fff;
`;

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* Responsive grid */
  gap: 2.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled.div`
  background-color: #282c34;
  padding: 2.5rem;
  border-radius: 10px;
  text-align: left;
  border: 1px solid #444;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

const Icon = styled.div`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  background-color: rgba(97, 218, 251, 0.1);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: #61dafb;
  margin-bottom: 1rem;
`;

const CardDescription = styled.p`
  font-size: 1rem;
  color: #b0b8c4;
  line-height: 1.5;
`;

const Features = () => {
  return (
    <FeaturesContainer id="features">
      <Headline>Core Features</Headline>
      <CardsContainer>
        <Card>
          <Icon>📈</Icon>
          <CardTitle>RWA Spot Trading</CardTitle>
          <CardDescription>
            Tokenized stocks and bonds with 24/7 P2P trading, limit orders, and TWAP—matching CEX quality on-chain.
          </CardDescription>
        </Card>
        <Card>
          <Icon>💹</Icon>
          <CardTitle>Integrated DeFi Suite</CardTitle>
          <CardDescription>
            Use assets as collateral for lending, liquidity mining, and yield farming in a closed-loop ecosystem.
          </CardDescription>
        </Card>
        <Card>
          <Icon>⚡️</Icon>
          <CardTitle>On-Chain Perpetuals</CardTitle>
          <CardDescription>
            Low-slippage derivatives with deep liquidity for hedging and speculation.
          </CardDescription>
        </Card>
        <Card>
          <Icon>🚀</Icon>
          <CardTitle>Pre-IPO Tokenization</CardTitle>
          <CardDescription>
            Invest in top unicorns with secondary market liquidity for qualified users.
          </CardDescription>
        </Card>
      </CardsContainer>
    </FeaturesContainer>
  );
};

export default Features;
import React from 'react';
import styled from 'styled-components';
import GlobalStyles from './components/GlobalStyles';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

function App() {
  return (
    <AppContainer>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
      </main>
    </AppContainer>
  );
}

export default App;
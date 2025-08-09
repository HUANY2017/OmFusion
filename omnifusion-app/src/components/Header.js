
import React from 'react';
import styled from 'styled-components';
import logo from '../logo.svg';
import Whitelist from './Whitelist';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #111;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: bold;
`;

const Logo = styled.img`
  height: 40px;
  margin-right: 0.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

const NavLink = styled.a`
  color: #fff;
  &:hover {
    color: #61dafb;
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <LogoContainer>
        <Logo src={logo} alt="Omni Fusion Logo" />
        Omni Fusion
      </LogoContainer>
      <Nav>
        <NavLink href="#home">Home</NavLink>
        <NavLink href="#about">About</NavLink>
        <NavLink href="#features">Features</NavLink>
        
        <NavLink href="#docs">Docs</NavLink>
      </Nav>
      <Whitelist />
    </HeaderContainer>
  );
};

export default Header;

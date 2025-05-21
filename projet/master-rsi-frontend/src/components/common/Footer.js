import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #2c3e50;
  color: white;
  padding: 1rem;
  text-align: center;
  margin-top: auto;
`;

export default function Footer() {
    return (
        <FooterContainer>
            <p>Master RSI - © {new Date().getFullYear()} All Rights Reserved</p>
        </FooterContainer>
    );
}
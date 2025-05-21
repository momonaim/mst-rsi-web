import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
`;

export const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
`;

export const Button = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  &:hover {
    background: #2980b9;
  }
  &:disabled {
    background: #95a5a6;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.div.withConfig({
  shouldForwardProp: (prop) => !['as'].includes(prop),
})`
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: -0.5rem;
`;
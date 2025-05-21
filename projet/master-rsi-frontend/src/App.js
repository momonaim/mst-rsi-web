import { AuthProvider } from './contexts/AuthContext';
import MainLayout from './components/common//MainLayout';
import GlobalStyle from './styles/GlobalStyles';
import AppRouter from './routes/AppRouter';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <>
      <GlobalStyle />
      <BrowserRouter>
        <AuthProvider>
          <MainLayout>
            <AppRouter />
          </MainLayout>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
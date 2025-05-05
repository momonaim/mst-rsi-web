import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TP1 from './components/TP1';
import TP2 from './components/TP2';
import TP3 from './components/TP3';
import TP4 from './components/TP4';
import TP5 from './components/TP5';
import TP6 from './components/TP6';
import ImageGenerator from './pages/ImageGenerator';
import WeatherApp from './pages/WeatherApp';
import VonKochCurve from './pages/VonKochCurve';
import RegexTester from './pages/RegexTester';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/p1tp1" element={<TP1 />} />
        <Route path="/p1tp2" element={<TP2 />} />
        <Route path="/p1tp3" element={<TP3 />} />
        <Route path="/p1tp4" element={<TP4 />} />
        <Route path="/p1tp5" element={<TP5 />} />
        <Route path="/p1tp6" element={<TP6 />} />
        <Route path="/p2tp1" element={<ImageGenerator />} />
        <Route path="/p2tp2" element={<WeatherApp />} />
        <Route path="/d1" element={<VonKochCurve />} />
        <Route path="/d2" element={<RegexTester />} />
      </Routes>
    </Router>
  );
}

export default App;

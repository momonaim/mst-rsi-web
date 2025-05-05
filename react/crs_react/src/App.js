import './App.css';
import CompteurAvecReducer from './CompteurAvecReducer';
import CompteurAvecState from './CompteurAvecState';
import ComposantAvecUseContext from './ComposantAvecUseContext';
import ComposantSansUseContext from './ComposantSansUseContext';
import ComposantSansUseMemo from './ComposantSansUseMemo';
import ComposantAvecUseMemo from './ComposantAvecUseMemo';
import ComponentAvecUseCounter from './ComposantAvecUseCounter';
import ComposantAvecForm from './ComposantAvecFormV1';
import ComposantAvecFormV1 from './ComposantAvecFormV1';
import ComposantAvecFormV2 from './ComposantAvecFormV2';

// Définition du reducer

function App() {
  return (
    <div className="App">
      <main className="main-content">
        <h2>Bienvenue sur mon application React</h2>
        <p>Ceci est un exemple d'application React avec des composés réutilisables.</p>
        {/* <CompteurAvecReducer />
        <CompteurAvecState />
        <ComposantAvecUseContext />
        <ComposantSansUseContext />
        <ComposantSansUseMemo />
        <ComposantAvecUseMemo />
        <ComponentAvecUseCounter /> */}
        {/* <ComposantAvecFormV1 /> */}
        <ComposantAvecFormV2 />

      </main>
    </div>
  );
}

export default App;


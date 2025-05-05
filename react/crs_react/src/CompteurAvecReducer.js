// AdvancedCounter.js
import React, { useReducer } from 'react';

const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + action.payload };
    case 'DECREMENT':
      return { ...state, count: state.count - action.payload };
    case 'MULTIPLY':
      return { ...state, count: state.count * action.payload };
    case 'RESET':
      return { ...state, count: 0 };
    default:
      return state;
  }
};

function CompteurAvecReducer() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div className="counter">
      <h3>Compteur Avancé (useReducer)</h3>
      <p>Valeur actuelle : {state.count}</p>
      <div className="counter-buttons">
        <button onClick={() => dispatch({ type: 'DECREMENT', payload: 1 })}>-1</button>
        <button onClick={() => dispatch({ type: 'INCREMENT', payload: 1 })}>+1</button>
        <button onClick={() => dispatch({ type: 'INCREMENT', payload: 5 })}>+5</button>
        <button onClick={() => dispatch({ type: 'MULTIPLY', payload: 3 })}>x3</button>
        <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      </div>
    </div>
  );
}

export default CompteurAvecReducer;

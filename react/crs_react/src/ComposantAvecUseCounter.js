import React from "react";
import useCounter from "./useCounter";

function ComponentAvecUseCounter() {
  const { count, increment, decrement, reset } = useCounter(0); // Initialisation à 0

  return (
    <div>
        <h1 className="red">ComposantAvecUseCounter</h1>
      <p>Compteur : {count}</p>
      <button className="btn" onClick={increment}>Incrémenter</button>
      <button className="btn" onClick={decrement}>Décrémenter</button>
      <button className="btn" onClick={reset}>Réinitialiser</button>
    </div>
  );
}

export default ComponentAvecUseCounter;
import { useState, useMemo } from "react";

const calcul = (num) => {
    console.log("calcul en cours ...");
    for (let i = 0; i < 20000000; i++) {}
    return num * 2;
};

function ComposantAvecUseMemo() {
    const [count, setCount] = useState(0);
    const [taches, setTaches] = useState([]);

    const result = useMemo(() => calcul(count), [count]);

    const increment = () => {
        setCount((c) => c + 1);
    };

    const addTache = () => {
        setTaches([...taches, "nouvelle tache"]);
    };

    return (
        <div>
            <h1 className="red">ComposantAvecUseMemo</h1>
            <h2>{taches.length} taches</h2>
            {taches.map((tache, index) => (
                <p key={index}>{tache}</p>
            ))}
            <button onClick={addTache}>Ajouter une tache</button>
            <div>Compteur : {count}</div>
            <button onClick={increment}>Incrementer</button>
            <h2>Calcul intensif</h2>
            <h2>{result}</h2>
        </div>
    );
}
export default ComposantAvecUseMemo;
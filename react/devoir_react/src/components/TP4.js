import { useState } from 'react';

export default function TP4() {
    const [length, setLength] = useState(5);
    const [word, setWord] = useState('');

    const generateWord = () => {
        const characters = 'abcdefghijklmnopqrstuvwxyz';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        setWord(result);
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>TP4 - Générateur de Mots Aléatoires</h2>
            <label>
                Longueur de la chaîne :
                <input
                    type="number"
                    min="1"
                    value={length}
                    onChange={(e) => setLength(parseInt(e.target.value))}
                    style={{ marginLeft: '10px' }}
                />
            </label>
            <div style={{ margin: '20px' }}>
                <button onClick={generateWord}>Générer un mot</button>
            </div>
            <h3>Mot aléatoire : <span>{word}</span></h3>
        </div>
    );
}

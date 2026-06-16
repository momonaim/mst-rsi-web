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
        <div style={styles.container}>
            <h2 style={styles.title}> TP4 - Générateur de mots aléatoires</h2>

            <label style={styles.label}>
                Longueur de la chaîne :
                <input
                    type="number"
                    min="1"
                    value={length}
                    onChange={(e) => setLength(parseInt(e.target.value) || 1)}
                    style={styles.input}
                />
            </label>

            <button style={styles.button} onClick={generateWord}>
                Générer un mot
            </button>

            <div style={styles.output}>
                {word ? (
                    <h3 style={styles.result}>
                        Mot généré : <span style={styles.word}>{word}</span>
                    </h3>
                ) : (
                    <p style={styles.prompt}>Cliquez sur le bouton pour générer un mot.</p>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        marginTop: '50px',
        padding: '40px',
        maxWidth: '400px',
        marginLeft: 'auto',
        marginRight: 'auto',
        textAlign: 'center',
        backgroundColor: '#f9f9f9',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        fontFamily: 'Arial, sans-serif'
    },
    title: {
        color: '#333',
        marginBottom: '30px'
    },
    label: {
        fontSize: '16px',
        color: '#444',
        marginBottom: '20px',
        display: 'block'
    },
    input: {
        marginLeft: '10px',
        padding: '6px 10px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '16px',
        width: '80px'
    },
    button: {
        marginTop: '20px',
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: '#fff',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
    },
    output: {
        marginTop: '30px'
    },
    result: {
        fontSize: '20px',
        color: '#222'
    },
    word: {
        fontWeight: 'bold',
        color: '#007bff'
    },
    prompt: {
        fontSize: '16px',
        color: '#666',
        fontStyle: 'italic'
    }
};

import { useState } from 'react';

export default function TP1() {
    const proverbes = [
        "On peut être intelligent toute sa vie et stupide un instant.",
        "Il ne faut pas vendre la peau de l’ours avant de l’avoir tué.",
        "Mieux vaut prévenir que guérir.",
        "Petit à petit, l’oiseau fait son nid.",
        "Qui ne tente rien n’a rien.",
        "L’habit ne fait pas le moine.",
        "Après la pluie, le beau temps.",
        "Rien ne sert de courir, il faut partir à point."
    ];

    const [proverbe, setProverbe] = useState('');

    function genererProverbe() {
        const index = Math.floor(Math.random() * proverbes.length);
        setProverbe(proverbes[index]);
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}> TP1 - Générateur de proverbes</h2>
            <div style={styles.card}>
                <p style={styles.quote}>{proverbe || "Cliquez pour générer un proverbe..."}</p>
            </div>
            <button style={styles.button} onClick={genererProverbe}>
                Générer un proverbe
            </button>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f0f4f8',
        padding: '20px',
    },
    title: {
        fontSize: '24px',
        color: '#333',
        marginBottom: '30px',
    },
    card: {
        backgroundColor: '#fff',
        padding: '20px 30px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        maxWidth: '500px',
        marginBottom: '20px',
        textAlign: 'center',
    },
    quote: {
        fontSize: '18px',
        color: '#444',
        fontStyle: 'italic',
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: '#fff',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
    },
};

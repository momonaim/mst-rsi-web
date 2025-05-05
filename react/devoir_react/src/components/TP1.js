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
        <div style={{ padding: '20px' }}>
            <h2>TP1 - Génération de proverbe aléatoire</h2>
            <p>{proverbe}</p>
            <button onClick={genererProverbe}>Générer proverbe</button>
        </div>
    );
}

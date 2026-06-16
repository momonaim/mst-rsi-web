import React, { useState, useRef } from 'react';

export default function TP3() {
    const [inputMinutes, setInputMinutes] = useState('1');
    const [totalSeconds, setTotalSeconds] = useState(0);
    const intervalRef = useRef(null);

    const startTimer = () => {
        if (intervalRef.current) return;

        if (inputMinutes && totalSeconds === 0) {
            setTotalSeconds(parseInt(inputMinutes) * 60);
        }

        if (totalSeconds <= 0 && !inputMinutes) return;

        intervalRef.current = setInterval(() => {
            setTotalSeconds(prev => {
                if (prev > 1) {
                    return prev - 1;
                } else {
                    clearInterval(intervalRef.current);
                    intervalRef.current = null;
                    alert(" Temps écoulé !");
                    return 0;
                }
            });
        }, 1000);
    };

    const pauseTimer = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
    };

    const resetTimer = () => {
        pauseTimer();
        setTotalSeconds(0);
        setInputMinutes('0');
    };

    const formatTime = () => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>TP3 - Minuteur</h2>

            <label style={styles.label}>
                Entrer les minutes :
                <input
                    type="number"
                    min="1"
                    value={inputMinutes}
                    onChange={e => setInputMinutes(e.target.value)}
                    disabled={totalSeconds > 0}
                    style={styles.input}
                />
            </label>

            <div style={styles.buttonContainer}>
                <button style={styles.button} onClick={startTimer}>Démarrer</button>
                <button style={styles.button} onClick={pauseTimer}>Pause</button>
                <button style={styles.button} onClick={resetTimer}>Réinitialiser</button>
            </div>

            <h1 style={styles.timer}>{formatTime()}</h1>
        </div>
    );
}

const styles = {
    container: {
        padding: '40px',
        maxWidth: '400px',
        margin: '50px auto 0',
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        fontFamily: 'Arial, sans-serif'
    },
    title: {
        color: '#333',
        marginBottom: '30px'
    },
    label: {
        fontSize: '16px',
        color: '#444',
        display: 'block',
        marginBottom: '15px'
    },
    input: {
        marginLeft: '10px',
        padding: '6px 12px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '16px',
        width: '80px'
    },
    buttonContainer: {
        marginTop: '20px',
        display: 'flex',
        justifyContent: 'center',
        gap: '10px'
    },
    button: {
        padding: '10px 15px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#007bff',
        color: 'white',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
    },
    timer: {
        marginTop: '30px',
        fontSize: '48px',
        color: '#333'
    }
};

import React, { useState, useRef } from 'react';

export default function TP3() {
    const [inputMinutes, setInputMinutes] = useState('');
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
                    alert("Temps écoulé !");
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
        setInputMinutes('');
    };

    const formatTime = () => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>TP3 - Simple Minuteur</h2>
            <label>
                Entrer les minutes :
                <input
                    type="number"
                    min="1"
                    value={inputMinutes}
                    onChange={e => setInputMinutes(e.target.value)}
                    disabled={totalSeconds > 0}
                    style={{ marginLeft: '10px' }}
                />
            </label>
            <div style={{ margin: '20px' }}>
                <button onClick={startTimer}>Start</button>
                <button onClick={pauseTimer}>Pause</button>
                <button onClick={resetTimer}>Reset</button>
            </div>
            <h2>{formatTime()}</h2>
        </div>
    );
}

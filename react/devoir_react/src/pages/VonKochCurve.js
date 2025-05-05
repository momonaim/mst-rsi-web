import React, { useState, useRef, useEffect } from 'react';

const VonKochCurve = () => {
    const [iterations, setIterations] = useState(0);
    const canvasRef = useRef(null);

    const drawSegment = (ctx, x1, y1, x2, y2, depth) => {
        if (depth === 0) {
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            return;
        }

        const dx = (x2 - x1) / 3;
        const dy = (y2 - y1) / 3;

        const xA = x1 + dx;
        const yA = y1 + dy;
        const xB = x1 + 2 * dx;
        const yB = y1 + 2 * dy;

        const angle = -Math.PI / 3;
        const xC = xA + (xB - xA) * Math.cos(angle) - (yB - yA) * Math.sin(angle);
        const yC = yA + (xB - xA) * Math.sin(angle) + (yB - yA) * Math.cos(angle);

        drawSegment(ctx, x1, y1, xA, yA, depth - 1);
        drawSegment(ctx, xA, yA, xC, yC, depth - 1);
        drawSegment(ctx, xC, yC, xB, yB, depth - 1);
        drawSegment(ctx, xB, yB, x2, y2, depth - 1);
    };

    const drawKochCurve = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();

        // Draw the curve
        drawSegment(ctx, 100, 300, 700, 300, iterations);
        ctx.stroke();
    };

    // Redraw when iterations change
    useEffect(() => {
        drawKochCurve();
    }, [iterations]);

    const handleIterationChange = (e) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 0 && value <= 10) {
            setIterations(value);
        }
    };

    return (
        <div style={{
            fontFamily: "'Times New Roman', Times, serif, sans-serif",
            textAlign: 'center',
            margin: 0,
            padding: '20px'
        }}>
            <h2 style={{ color: '#333' }}>Courbe de Von Koch</h2>
            <div>
                <label htmlFor="iterations">Nombre d'itérations :</label>
                <input
                    type="number"
                    id="iterations"
                    value={iterations}
                    min="0"
                    max="9"
                    onChange={handleIterationChange}
                    style={{ fontSize: '16px', margin: '10px' }}
                />
            </div>
            <canvas
                ref={canvasRef}
                width={800}
                height={400}
                style={{
                    border: '2px solid #904f13',
                    backgroundColor: 'white',
                    display: 'block',
                    margin: '20px auto',
                    boxShadow: '2px 2px 10px rgba(31, 0, 0, 0.3)'
                }}
            />
        </div>
    );
};

export default VonKochCurve;
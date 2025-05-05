import React, { useState } from "react";


export default function TP2() {
    const [display, setDisplay] = useState('');
    // Button style object to avoid repetition
    const buttonStyle = {
        height: '50px',
        fontSize: '18px',
        backgroundColor: '#f4f4f4',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    };

    const addValue = (value) => {
        setDisplay(display + value);
    };

    const calculate = () => {
        try {
            // Using Function constructor instead of eval for better security
            const result = new Function(`return ${display}`)();
            setDisplay(String(result));
        } catch (e) {
            setDisplay("Erreur");
        }
    };

    const clearDisplay = () => {
        setDisplay('');
    };

    return (
        <div style={{
            fontFamily: 'Arial, sans-serif',
            padding: '40px',
            textAlign: 'center'
        }}>
            <h1>TP2 - Calculatrice simple</h1>
            <div style={{
                display: 'inline-block',
                backgroundColor: '#e0e0e0',
                padding: '15px',
                borderRadius: '10px'
            }}>
                <input
                    type="text"
                    value={display}
                    readOnly
                    style={{
                        width: '100%',
                        height: '40px',
                        fontSize: '18px',
                        marginBottom: '10px',
                        padding: '5px',
                        textAlign: 'right'
                    }}
                />
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 60px)',
                    gap: '10px',
                    justifyContent: 'center'
                }}>
                    <button onClick={() => addValue('7')} style={buttonStyle}>7</button>
                    <button onClick={() => addValue('8')} style={buttonStyle}>8</button>
                    <button onClick={() => addValue('9')} style={buttonStyle}>9</button>
                    <button onClick={() => addValue('+')} style={buttonStyle}>+</button>

                    <button onClick={() => addValue('4')} style={buttonStyle}>4</button>
                    <button onClick={() => addValue('5')} style={buttonStyle}>5</button>
                    <button onClick={() => addValue('6')} style={buttonStyle}>6</button>
                    <button onClick={() => addValue('-')} style={buttonStyle}>-</button>

                    <button onClick={() => addValue('1')} style={buttonStyle}>1</button>
                    <button onClick={() => addValue('2')} style={buttonStyle}>2</button>
                    <button onClick={() => addValue('3')} style={buttonStyle}>3</button>
                    <button onClick={() => addValue('*')} style={buttonStyle}>*</button>

                    <button onClick={() => addValue('0')} style={buttonStyle}>0</button>
                    <button onClick={() => addValue('.')} style={buttonStyle}>.</button>
                    <button onClick={calculate} style={buttonStyle}>=</button>
                    <button onClick={() => addValue('/')} style={buttonStyle}>/</button>

                    <button onClick={clearDisplay} style={buttonStyle}>C</button>
                </div>
            </div>
        </div>
    );
}


import React, { useState } from 'react'

export default function TP6() {
    const [html, setHtml] = useState('<h1>Hello World</h1>');
    const [css, setCss] = useState('h1 { color: red; }');
    const [js, setJs] = useState('console.log("Hello World");');

    const runCode = () => {
        const result = html + `<style>${css}</style><script>${js}</script>`;
        const outputFrame = document.getElementById('output');
        outputFrame.srcdoc = result;
    };

    return (<>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr auto', height: '100vh', gap: '5px' }}>
            <div style={{ backgroundColor: '#ffe4e1', padding: '10px' }}>
                <h3>HTML</h3>
                <textarea
                    value={html}
                    onChange={(e) => setHtml(e.target.value)}
                    style={{ width: '100%', height: '100%', padding: '10px', fontFamily: 'monospace', fontSize: '14px', boxSizing: 'border-box', resize: 'none', border: 'none' }}
                />
            </div>
            <div style={{ backgroundColor: '#e0ffff', padding: '10px' }}>
                <h3>CSS</h3>
                <textarea
                    value={css}
                    onChange={(e) => setCss(e.target.value)}
                    style={{ width: '100%', height: '100%', padding: '10px', fontFamily: 'monospace', fontSize: '14px', boxSizing: 'border-box', resize: 'none', border: 'none' }}
                />
            </div>
            <div style={{ backgroundColor: '#fffacd', padding: '10px' }}>
                <h3>JavaScript</h3>
                <textarea
                    value={js}
                    onChange={(e) => setJs(e.target.value)}
                    style={{ width: '100%', height: '100%', padding: '10px', fontFamily: 'monospace', fontSize: '14px', boxSizing: 'border-box', resize: 'none', border: 'none' }}
                />
            </div>
            <div style={{ backgroundColor: '#f0fff0', padding: '10px' }}>
                <h3>Résultat</h3>
                <iframe title="output" id="output" style={{ width: '100%', height: '100%', border: 'none' }} />
            </div>
            <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: '10px', backgroundColor: '#ddd' }}>
                <button onClick={runCode} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', border: 'none', backgroundColor: '#4CAF50', color: 'white', borderRadius: '5px' }}>
                    Exécuter
                </button>
            </div>
        </div>
    </>
    );
}

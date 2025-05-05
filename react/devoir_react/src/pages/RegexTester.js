import React, { useState, useEffect } from 'react';

const RegexTester = () => {
    const [regexInput, setRegexInput] = useState('/\\d{2}/');
    const [globalOption, setGlobalOption] = useState(false);
    const [ignoreCaseOption, setIgnoreCaseOption] = useState(false);
    const [testString, setTestString] = useState('Master RSI 2024-2025 MOUADILI');
    const [action, setAction] = useState('extract');
    const [replaceWith, setReplaceWith] = useState('');
    const [result, setResult] = useState('');
    const [showReplaceField, setShowReplaceField] = useState(false);

    useEffect(() => {
        setShowReplaceField(action === 'replace');
    }, [action]);

    const testRegex = () => {
        try {
            let processedRegex = regexInput.trim();
            if (processedRegex.startsWith("/") && processedRegex.endsWith("/")) {
                processedRegex = processedRegex.slice(1, -1);
            }

            // Build options
            let options = '';
            if (globalOption) options += 'g';
            if (ignoreCaseOption) options += 'i';

            // Create regex
            const regex = new RegExp(processedRegex, options);

            if (action === 'extract') {
                // Extract matches
                const matches = testString.match(regex);

                if (matches) {
                    setResult('Correspondances trouvées : ' + matches.join(', '));
                } else {
                    setResult('Aucune correspondance trouvée.');
                }
            } else {
                // Replace
                const replacedString = testString.replace(regex, replaceWith);
                setResult(`Chaîne modifiée : ${replacedString}`);
            }
        } catch (e) {
            setResult(`Erreur : ${e.message}\n\nVérifiez votre expression régulière.`);
        }
    };

    return (
        <div style={{
            fontFamily: 'Arial, sans-serif',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px'
        }}>
            <div style={{
                border: '1px solid #ccc',
                padding: '20px',
                borderRadius: '5px',
                backgroundColor: '#f9f9f9'
            }}>
                <h1>TESTEUR D'EXPRESSIONS REGULIERES</h1>
                <h2>EN JAVASCRIPT</h2>

                <div>
                    <label htmlFor="regex"><strong>Expression régulière :</strong></label><br />
                    <input
                        type="text"
                        id="regex"
                        value={regexInput}
                        onChange={(e) => setRegexInput(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            margin: '5px 0 15px 0',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                <div style={{ margin: '15px 0' }}>
                    <strong>Options :</strong><br />
                    <label>
                        <input
                            type="checkbox"
                            id="global"
                            checked={globalOption}
                            onChange={(e) => setGlobalOption(e.target.checked)}
                        /> g:
                    </label>
                    <label>
                        <input
                            type="checkbox"
                            id="ignoreCase"
                            checked={ignoreCaseOption}
                            onChange={(e) => setIgnoreCaseOption(e.target.checked)}
                        /> i:
                    </label>
                </div>

                <div>
                    <label htmlFor="testString"><strong>Chaine à tester :</strong></label><br />
                    <textarea
                        id="testString"
                        rows="1"
                        value={testString}
                        onChange={(e) => setTestString(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px',
                            margin: '5px 0 15px 0',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                <div style={{ margin: '15px 0' }}>
                    <strong>Type action :</strong><br />
                    <label>
                        <input
                            type="radio"
                            name="action"
                            value="extract"
                            checked={action === 'extract'}
                            onChange={() => setAction('extract')}
                        /> Extraire :
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="action"
                            value="replace"
                            checked={action === 'replace'}
                            onChange={() => setAction('replace')}
                        /> Remplacer :
                    </label>
                    {showReplaceField && (
                        <input
                            type="text"
                            id="replaceWith"
                            value={replaceWith}
                            onChange={(e) => setReplaceWith(e.target.value)}
                            style={{
                                width: '200px',
                                display: 'inline-block',
                                marginLeft: '10px'
                            }}
                        />
                    )}
                </div>

                <button
                    onClick={testRegex}
                    style={{
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        padding: '10px 15px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Résultat du test
                </button>

                <hr />

                <textarea
                    className="result"
                    id="result"
                    rows="6"
                    value={result}
                    readOnly
                    style={{
                        backgroundColor: '#fff',
                        border: '1px solid #ddd',
                        padding: '15px',
                        minHeight: '50px',
                        width: '100%',
                        boxSizing: 'border-box'
                    }}
                />
            </div>
        </div>
    );
};

export default RegexTester;
import React, { useState } from 'react';

const ImageGenerator = () => {
    const [numImages, setNumImages] = useState(1);
    const [images, setImages] = useState([]);

    const generateImages = () => {
        if (numImages <= 0 || numImages > 20) {
            alert("Veuillez entrer un nombre valide entre 1 et 20.");
            return;
        }

        const newImages = [];
        for (let i = 0; i < numImages; i++) {
            newImages.push(`https://picsum.photos/300/200?random=${Math.random()}`);
        }
        setImages(newImages);
    };

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h1>Génération d'Images Aléatoires</h1>
            <div>
                <label htmlFor="num-images">Nombre d'images à afficher :</label>
                <input
                    type="number"
                    id="num-images"
                    value={numImages}
                    onChange={(e) => setNumImages(Number(e.target.value))}
                    min="1"
                    max="20"
                    style={{ margin: '10px', padding: '5px', width: '60px' }}
                />
                <button onClick={generateImages} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Générer les images
                </button>
            </div>

            <div className="images-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
                {images.map((imgSrc, index) => (
                    <div
                        key={index}
                        className="image-item"
                        style={{
                            maxWidth: '300px',
                            textAlign: 'center',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'scale(1.05)';
                            e.target.style.boxShadow = '0 8px 12px rgba(0, 0, 0, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                        }}
                    >
                        <img
                            src={imgSrc}
                            alt={`aléatoire ${index + 1}`}
                            style={{ width: '100%', height: 'auto', borderBottom: '3px solid #eee' }}
                        />

                        <p
                            className="image-label"
                            style={{
                                backgroundColor: '#eee',
                                padding: '10px',
                                marginTop: '10px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                color: '#333',
                                borderRadius: '5px',
                            }}
                        >
                            Image aléatoire {index + 1}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageGenerator;

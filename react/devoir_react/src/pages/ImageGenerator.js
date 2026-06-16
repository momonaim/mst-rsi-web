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
        <div style={styles.container}>
            <h1 style={styles.title}> Génération d'Images Aléatoires</h1>

            <div style={styles.controls}>
                <label htmlFor="num-images" style={styles.label}>
                    Nombre d'images :
                </label>
                <input
                    type="number"
                    id="num-images"
                    value={numImages}
                    onChange={(e) => setNumImages(Number(e.target.value))}
                    min="1"
                    max="20"
                    style={styles.input}
                />
                <button onClick={generateImages} style={styles.button}>
                    Générer
                </button>
            </div>

            <div style={styles.imageGrid}>
                {images.map((imgSrc, index) => (
                    <div key={index} style={styles.imageCard}>
                        <img
                            src={imgSrc}
                            alt={`Aléatoire ${index + 1}`}
                            style={styles.image}
                        />
                        <p style={styles.caption}>Image aléatoire {index + 1}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '40px 20px',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '1200px',
        margin: 'auto',
        textAlign: 'center',
    },
    title: {
        fontSize: '28px',
        marginBottom: '30px',
        color: '#333',
    },
    controls: {
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        flexWrap: 'wrap',
        alignItems: 'center'
    },
    label: {
        fontSize: '16px',
        color: '#444',
    },
    input: {
        padding: '8px 12px',
        fontSize: '16px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        width: '70px',
        textAlign: 'center',
    },
    button: {
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    },
    imageGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '20px',
    },
    imageCard: {
        backgroundColor: '#fff',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    image: {
        width: '100%',
        height: 'auto',
        display: 'block',
        transition: 'transform 0.3s ease',
    },
    caption: {
        backgroundColor: '#f0f0f0',
        padding: '10px',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
        margin: 0,
    }
};

export default ImageGenerator;

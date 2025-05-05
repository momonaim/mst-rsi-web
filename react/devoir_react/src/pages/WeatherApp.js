import React, { useState } from 'react';

const WeatherApp = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [error, setError] = useState('');

    const getWeather = async () => {
        setError('');
        setWeatherData(null);

        if (!city.trim()) {
            setError('Veuillez entrer une ville.');
            return;
        }

        try {
            // Obtenir les coordonnées de la ville
            const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`);
            const geoData = await geoResponse.json();
            if (!geoData.results || geoData.results.length === 0) {
                setError('Ville non trouvée. Essayez à nouveau.');
                return;
            }

            const { latitude, longitude } = geoData.results[0];

            // Obtenir les données météorologiques
            const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const weatherData = await weatherResponse.json();
            const { current_weather } = weatherData;

            setWeatherData({
                temperature: current_weather.temperature,
                windspeed: current_weather.windspeed,
                winddirection: current_weather.winddirection,
            });
        } catch (error) {
            console.error('Erreur lors de la récupération des données météorologiques', error);
            setError('Erreur lors de la récupération des données météorologiques.');
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.container}>
                <h1 style={styles.title}>Informations de la Météo</h1>
                <input
                    type="text"
                    placeholder="Entrez une ville"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={styles.input}
                />
                <button onClick={getWeather} style={styles.button}>
                    Voir la météo
                </button>
                {error && <div style={styles.error}>{error}</div>}
                {weatherData && (
                    <div style={styles.weatherInfo}>
                        <h2>Météo à {city}</h2>
                        <p>Température actuelle : {weatherData.temperature}°C</p>
                        <p>Vitesse du vent : {weatherData.windspeed} km/h</p>
                        <p>Direction du vent : {weatherData.winddirection}°</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    pageContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f4f7fa',
        margin: 0,
    },
    container: {
        width: '100%',
        maxWidth: '600px',
        padding: '20px',
        backgroundColor: '#fff',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        borderRadius: '10px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: '#333',
        marginBottom: '20px',
    },
    input: {
        padding: '10px',
        fontSize: '16px',
        width: '100%',
        maxWidth: '250px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        marginBottom: '15px',
        boxSizing: 'border-box',
        display: 'block',
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    button: {
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#bb3c2e',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
        width: '100%',
        maxWidth: '250px',
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    weatherInfo: {
        marginTop: '20px',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
    },
    error: {
        color: 'red',
        fontSize: '16px',
        marginTop: '10px',
    },
};

export default WeatherApp;

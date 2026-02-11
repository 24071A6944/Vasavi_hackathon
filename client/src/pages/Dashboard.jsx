import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = ({ data }) => {
    const navigate = useNavigate();

    // Redirect if no data is present (direct access)
    useEffect(() => {
        if (!data) {
            navigate('/advisory');
        }
    }, [data, navigate]);

    if (!data) return null;

    const { sensorData, weatherData, recommendations } = data;

    const getRiskClass = (risk) => {
        switch (risk) {
            case 'High': return 'risk-card high';
            case 'Medium': return 'risk-card medium';
            case 'Low': return 'risk-card low';
            default: return 'risk-card';
        }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-head">
                <h1>Advisory Dashboard</h1>
                <button onClick={() => navigate('/advisory')} className="new-query-btn">New Query</button>
            </header>

            {/* Sensor Data Section */}
            <section className="data-section">
                <h2>Live Sensor Data</h2>
                <div className="sensor-grid">
                    <div className="sensor-card moisture">
                        <span className="icon">💧</span>
                        <h3>Soil Moisture</h3>
                        <p>{sensorData.soilMoisture}%</p>
                    </div>
                    <div className="sensor-card temp">
                        <span className="icon">🌡️</span>
                        <h3>Temperature</h3>
                        <p>{sensorData.temperature}°C</p>
                        <span className="sub-text">Air Temp: {sensorData.airTemperature || sensorData.temperature}°C</span>
                    </div>
                    <div className="sensor-card humidity">
                        <span className="icon">☁️</span>
                        <h3>Humidity</h3>
                        <p>{sensorData.humidity}%</p>
                    </div>
                </div>
            </section>

            {/* Weather Section */}
            <section className="weather-section">
                <div className="weather-banner">
                    <div>
                        <h2>Weather Forecast</h2>
                        <p>{weatherData.condition}</p>
                    </div>
                    <div className="weather-details">
                        <span>🌧️ Rain Chance: {weatherData.chanceOfRain}%</span>
                        <span>🌡️ Forecast: {weatherData.forecastTemp}°C</span>
                    </div>
                </div>
            </section>

            {/* Recommendations Section */}
            <section className="rec-section">
                <h2>Recommendations</h2>
                {recommendations.length === 0 ? (
                    <div className="no-risk">
                        <h3>✅ No Actions Needed</h3>
                        <p>Your crop conditions look good. Continue standard practices.</p>
                    </div>
                ) : (
                    <div className="rec-grid">
                        {recommendations.map((rec, index) => (
                            <div key={index} className={getRiskClass(rec.risk)}>
                                <div className="risk-badge">{rec.risk} Risk</div>
                                <h3>{rec.action}</h3>
                                <div className="rec-details">
                                    <p><strong>Why:</strong> {rec.reason}</p>
                                    <p><strong>Consequence:</strong> {rec.consequence}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;

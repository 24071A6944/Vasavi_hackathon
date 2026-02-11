import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>AgriAdvisor</h1>
                    <h2>Smart Farming Made Simple</h2>
                    <p>
                        Real-time soil monitoring and intelligent crop advisory powered by IoT sensors.
                        Get precise recommendations to maximize your yield.
                    </p>
                    <Link to="/advisory" className="cta-button">Get Advisory</Link>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="steps-section">
                <h2>How It Works</h2>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <h3>Monitor</h3>
                        <p>Our IoT sensors continuously track soil moisture, temperature, and humidity.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Analyze</h3>
                        <p>Provide your crop details. We combine it with sensor data and weather forecasts.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Advise</h3>
                        <p>Receive actionable, clear recommendations to improve your crop health.</p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <h2>Key Features</h2>
                <div className="features-grid">
                    <div className="feature-item">
                        <span className="feature-icon">📡</span>
                        <h3>Real-time Data</h3>
                        <p>Live data from field sensors.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🌦️</span>
                        <h3>Weather Integration</h3>
                        <p>Forecast-aware logic.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🛡️</span>
                        <h3>Risk Alerts</h3>
                        <p>Early warning for diseases.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📱</span>
                        <h3>Easy to Use</h3>
                        <p>Designed for farmers.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

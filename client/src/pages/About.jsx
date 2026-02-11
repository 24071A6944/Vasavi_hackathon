import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <header className="about-header">
                <h1>About AgriAdvisor</h1>
                <p>Empowering farmers with data-driven insights.</p>
            </header>

            <section className="about-content">
                <div className="about-section">
                    <h2>The Problem</h2>
                    <p>
                        Modern farming faces unpredictable weather, soil degradation, and pest attacks.
                        Traditional methods often rely on guesswork, leading to resource wastage and lower yields.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Our Solution</h2>
                    <p>
                        AgriAdvisor bridges the gap between technology and agriculture.
                        By using low-cost IoT sensors and smart algorithms, we provide real-time,
                        actionable advice tailored to your specific crop and soil conditions.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Why Choose Us?</h2>
                    <ul>
                        <li><strong>Low-Cost Sensors:</strong> Affordable hardware for every farmer.</li>
                        <li><strong>Transparent AI:</strong> We explain <em>why</em> we recommend an action.</li>
                        <li><strong>Farmer-First:</strong> Simple, intuitive interface in your local language context.</li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default About;

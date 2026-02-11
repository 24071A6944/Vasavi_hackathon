import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Advisory.css';

const Advisory = ({ setRecommendations }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        crop: '',
        stage: '',
        location: '',
        fertilizer: '',
        daysSinceFertilizer: '',
        pesticide: 'No'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // Format: "Lat: 12.34, Lon: 56.78"
                setFormData(prev => ({
                    ...prev,
                    location: `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`
                }));
            },
            (error) => {
                console.error("Error detecting location:", error);
                alert('Unable to retrieve your location. Please check browser permissions.');
            }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/recommendations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Failed to fetch recommendations');
            }

            const result = await response.json();
            // Pass the result up to App.jsx or context to share with Dashboard
            setRecommendations(result.data);
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Error connecting to server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="advisory-container">
            <div className="form-wrapper">
                <h2>Get Expert Advice</h2>
                <p>Fill in the details below to receive personalized recommendations.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Crop Type</label>
                            <select name="crop" value={formData.crop} onChange={handleChange} required>
                                <option value="">Select Crop</option>
                                <option value="Wheat">Wheat</option>
                                <option value="Rice">Rice</option>
                                <option value="Maize">Maize</option>
                                <option value="Cotton">Cotton</option>
                                <option value="Tomato">Tomato</option>
                                <option value="Potato">Potato</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Growth Stage</label>
                            <select name="stage" value={formData.stage} onChange={handleChange} required>
                                <option value="">Select Stage</option>
                                <option value="Early">Early (Seedling)</option>
                                <option value="Mid">Mid (Vegetative)</option>
                                <option value="Late">Late (Flowering/Harvest)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Location</label>
                            <div className="location-group">
                                <input
                                    type="text"
                                    name="location"
                                    placeholder="e.g., Punjab or coords"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                                <button type="button" className="location-btn" onClick={handleGetLocation} title="Get Current Location">
                                    📍 Only
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Last Fertilizer Used</label>
                            <input
                                type="text"
                                name="fertilizer"
                                placeholder="e.g., Urea"
                                value={formData.fertilizer}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Days Since Fertilizer</label>
                            <input
                                type="number"
                                name="daysSinceFertilizer"
                                placeholder="e.g., 5"
                                value={formData.daysSinceFertilizer}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Pesticide Applied Recently?</label>
                            <select name="pesticide" value={formData.pesticide} onChange={handleChange} required>
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="submit-btn full-width" disabled={loading}>
                        {loading ? 'Analyzing...' : 'Get Recommendations'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Advisory;

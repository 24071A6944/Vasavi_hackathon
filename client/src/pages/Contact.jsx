import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Thank you! Your message has been sent.');
        e.target.reset();
    };

    return (
        <div className="contact-container">
            <div className="contact-wrapper">
                <h1>Contact Us</h1>
                <p>Have questions or need support? Reach out to us.</p>

                {status && <div className="success-message">{status}</div>}

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="How can we help?" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="submit-btn primary">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;

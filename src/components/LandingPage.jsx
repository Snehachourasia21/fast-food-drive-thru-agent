import React from 'react';
import './LandingPage.css';

export default function LandingPage({ onStart }) {
    return (
        <div className="landing-container">
            <div className="landing-content">
                <div className="badge">Next Gen Dining</div>
                <h1 className="title-gradient">Fast Food Drive-Thru Agent</h1>
                <p className="subtitle">Experience the future of drive-thru. Just speak naturally.</p>

                <div className="features">
                    <div className="feature-item">
                        <span className="icon">🎙️</span>
                        <span>Voice Ordering</span>
                    </div>
                    <div className="feature-item">
                        <span className="icon">⚡</span>
                        <span>Instant Parse</span>
                    </div>
                    <div className="feature-item">
                        <span className="icon">🤖</span>
                        <span>Smart Agent</span>
                    </div>
                </div>

                <button className="cta-button" onClick={onStart}>
                    START ORDERING
                </button>
            </div>

            {/* Background Graphic Elements */}
            <div className="glow-orb orb-1"></div>
            <div className="glow-orb orb-2"></div>
        </div>
    );
}

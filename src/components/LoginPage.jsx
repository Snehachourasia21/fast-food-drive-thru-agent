import React, { useState } from 'react';
import './LoginPage.css';

export default function LoginPage({ onLogin }) {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onLogin(name);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Welcome</h2>
                <p>Please enter your name to start your order.</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" disabled={!name.trim()}>
                        Continue &rarr;
                    </button>
                </form>
            </div>
        </div>
    );
}

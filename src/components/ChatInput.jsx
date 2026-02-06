import React, { useState, useEffect } from 'react';
import './ChatInput.css';

// Simple Mic Icon Component
const MicIcon = ({ listening }) => (
    <svg
        viewBox="0 0 24 24"
        fill={listening ? "#FF4444" : "currentColor"}
        width="24" height="24"
        className={listening ? "animate-pulse" : ""}
    >
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 2.34 9 5v6c0 1.66 1.34 3 3 3z" />
        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
    </svg>
);

export default function ChatInput({ onSendMessage, disabled }) {
    const [text, setText] = useState("");
    const [listening, setListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        // Initialize SpeechRecognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recog = new SpeechRecognition();
            recog.continuous = false; // Stop after one sentence for drive-thru feel
            recog.interimResults = false;
            recog.lang = 'en-US';

            recog.onstart = () => {
                setListening(true);
            };

            recog.onend = () => {
                setListening(false);
            };

            recog.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setText(transcript);
                // Optional: Auto-send on voice end?
                // Let's populate it so user can confirm or add more, unless we want full hands-free.
                // For "Drive-Thru", let's auto-send after a brief pause or just put it in input.
                // Let's just put it in input for now to avoid accidental sends, 
                // OR better: auto-send if confidence is high. 
                // Let's populate input and user clicks send for MVP safety, OR user presses mic again to stop?
                // Actually, 'continuous=false' stops automatically.
                // Let's set it to text and let user hit send for now.
            };

            recog.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setListening(false);
            };

            setRecognition(recog);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) {
            alert("Voice input is not supported in this browser. Try Chrome.");
            return;
        }

        if (listening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && !disabled) {
            onSendMessage(text);
            setText("");
        }
    };

    return (
        <div className="input-wrapper">
            {listening && <div className="listening-indicator">Adjusting headset... (Listening)</div>}
            <form className="chat-input-container" onSubmit={handleSubmit}>
                <button
                    type="button"
                    className={`mic-btn ${listening ? 'active' : ''}`}
                    onClick={toggleListening}
                    title="Press to Speak"
                    disabled={disabled}
                >
                    <MicIcon listening={listening} />
                </button>
                <input
                    type="text"
                    className="chat-input"
                    placeholder={listening ? "Listening..." : "Type or click mic to speak..."}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={disabled} // Maybe keep enabled so they can correct voice input?
                />
                <button type="submit" className="primary chat-submit-btn" disabled={!text.trim() || disabled}>
                    Send
                </button>
            </form>
        </div>
    );
}

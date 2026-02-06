import React, { useRef, useEffect } from 'react';
import './ChatInterface.css';

export default function ChatInterface({ messages, isTyping }) {
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    return (
        <div className="chat-container scrollbar-hide">
            {messages.map((msg, idx) => (
                <div
                    key={idx}
                    className={`message-row ${msg.role === 'user' ? 'user-row' : 'agent-row'}`}
                >
                    <div className="message-bubble">
                        <p>{msg.text}</p>
                    </div>
                </div>
            ))}

            {isTyping && (
                <div className="message-row agent-row">
                    <div className="message-bubble typing-bubble">
                        <div className="dot" style={{ animationDelay: '0ms' }}></div>
                        <div className="dot" style={{ animationDelay: '150ms' }}></div>
                        <div className="dot" style={{ animationDelay: '300ms' }}></div>
                    </div>
                </div>
            )}
            <div ref={endRef} />
        </div>
    );
}

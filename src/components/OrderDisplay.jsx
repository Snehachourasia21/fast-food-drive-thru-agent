import React from 'react';
import './OrderDisplay.css';

export default function OrderDisplay({ order }) {
    return (
        <div className="order-display-container">
            <div className="order-header">
                <h2>Live Order State</h2>
                <span className={`status-badge ${order.status}`}>{order.status.toUpperCase()}</span>
            </div>
            <div className="json-viewer">
                <pre>
                    <code>{JSON.stringify(order, null, 2)}</code>
                </pre>
            </div>
        </div>
    );
}

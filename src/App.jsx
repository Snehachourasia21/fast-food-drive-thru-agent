import { useState, useEffect, useRef } from 'react';
import ChatInterface from './components/ChatInterface';
import ChatInput from './components/ChatInput';
import OrderDisplay from './components/OrderDisplay';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import { parseMessage, INITIAL_ORDER } from './lib/orderParser';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // landing, login, agent
  const [user, setUser] = useState(null);

  const [messages, setMessages] = useState([]);
  const [order, setOrder] = useState(INITIAL_ORDER);
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  // Initialize Greeting when User Logs in
  useEffect(() => {
    if (currentView === 'agent' && user) {
      setMessages([
        { role: 'agent', text: "Welcome to Fast Food Drive-Thru Agent. What can I get you?" }
      ]);
      // Optional: Speak greeting immediately?
      // speak(...) 
    }
  }, [currentView, user]);

  // Speak function
  const speak = (text) => {
    if (!voiceEnabled) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha")) || voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    window.speechSynthesis.getVoices();
  }, []);

  const handleSendMessage = async (text) => {
    const newMessages = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setIsTyping(true);

    setTimeout(() => {
      const { newOrder, agentResponse } = parseMessage(order, text);

      setOrder(newOrder);
      setMessages(prev => [
        ...prev,
        { role: 'agent', text: agentResponse }
      ]);
      setIsTyping(false);
      speak(agentResponse);
    }, 600);
  };

  // View Routing
  if (currentView === 'landing') {
    return <LandingPage onStart={() => setCurrentView('login')} />;
  }

  if (currentView === 'login') {
    return <LoginPage onLogin={(name) => {
      setUser(name);
      setCurrentView('agent');
    }} />;
  }

  return (
    <div className="app-container">
      <div className="left-panel">
        <header className="chat-header">
          <div className="header-content">
            <h1>Fast Food Drive-Thru Agent</h1>
            <span className="subtitle">Voice-to-Order Simulator</span>
          </div>
          <button
            className={`voice-toggle ${voiceEnabled ? 'on' : 'off'}`}
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            title={voiceEnabled ? "Mute Agent" : "Unmute Agent"}
          >
            {voiceEnabled ? "🔊" : "🔇"}
          </button>
        </header>
        <ChatInterface messages={messages} isTyping={isTyping} />
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
      <div className="right-panel">
        <OrderDisplay order={order} />
      </div>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { triggerSOS } from '../../utils/api';

const VoiceNav = () => {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const { user, lang } = useUser();

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) return null;

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';

  const startListening = () => {
    setIsListening(true);
    recognition.start();
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    setRecognizedText(transcript);
    setShowToast(true);
    setIsListening(false);
    
    setTimeout(() => setShowToast(false), 3000);

    // Command Logic
    if (transcript.includes('नौकरी') || transcript.includes('show jobs') || transcript.includes('home')) {
      navigate('/home');
    } else if (transcript.includes('profile') || transcript.includes('प्रोफाइल')) {
      navigate('/profile');
    } else if (transcript.includes('sos') || transcript.includes('मदद चाहिए') || transcript.includes('help')) {
      // In a real app we'd trigger the SOS modal or direct API
      alert("Voice SOS Triggered!");
    } else if (transcript.includes('resume') || transcript.includes('रिज्यूमे')) {
      navigate('/profile');
      // Logic to auto-scroll to resume would go here
    }
    // ← WRITE YOUR CODE HERE: add more voice commands as needed
  };

  recognition.onerror = () => setIsListening(false);
  recognition.onend = () => setIsListening(false);

  return (
    <>
      <div style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 1000 }}>
        <button
          onClick={startListening}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: isListening ? '#dc3545' : '#7a1520',
            color: 'white',
            border: '4px solid #fceee5',
            fontSize: '24px',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: isListening ? 'pulse-voice 1.5s infinite' : 'none'
          }}
        >
          {isListening ? '🛑' : '🎙️'}
        </button>
      </div>

      {showToast && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '30px',
          fontSize: '14px',
          zIndex: 10001,
          animation: 'fade-in 0.3s ease'
        }}>
          Recognized: "{recognizedText}"
        </div>
      )}

      <style>{`
        @keyframes pulse-voice {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(220,53,69,0.7); }
          70% { transform: scale(1.1); box-shadow: 0 0 0 15px rgba(220,53,69,0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(220,53,69,0); }
        }
        @keyframes fade-in {
          from { opacity: 0; bottom: 80px; }
          to { opacity: 1; bottom: 100px; }
        }
      `}</style>
    </>
  );
};

export default VoiceNav;

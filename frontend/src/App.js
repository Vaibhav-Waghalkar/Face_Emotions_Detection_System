import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import './App.css';

// Don't forget to run: npm install react-webcam

const videoConstraints = {
  width: 640,
  height: 480,
  facingMode: 'user'
};

function App() {
  const [emotion, setEmotion] = useState('Waiting...');
  const [isDetecting, setIsDetecting] = useState(false);
  const webcamRef = useRef(null);

  const capture = useCallback(async () => {
    if (isDetecting) return;
    const screenshot = webcamRef.current?.getScreenshot?.();
    if (!screenshot) return;

    setIsDetecting(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/detect_emotion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: screenshot })
      });
      const data = await response.json();
      setEmotion(data?.emotion ?? 'N/A');
    } catch (e) {
      setEmotion('N/A');
    } finally {
      setIsDetecting(false);
    }
  }, [isDetecting]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      capture();
    }, 500);
    return () => clearInterval(intervalId);
  }, [capture]);

  return (
    <div className="App">
      <h1>Real-Time Emotion Detection</h1>
      <div className="video-container">
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="webcam"
        />
      </div>
      <h2>Detected Emotion: {emotion}</h2>
    </div>
  );
}

export default App;



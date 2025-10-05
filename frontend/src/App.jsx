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
  // Hold full emotion data: { dominant: string, scores: Record<string, number> }
  const [emotionData, setEmotionData] = useState({ dominant: 'Waiting...', scores: {} });
  const [isDetecting, setIsDetecting] = useState(false);
  const webcamRef = useRef(null);

  const capture = useCallback(async () => {
    if (isDetecting) return;
    const screenshot = webcamRef.current?.getScreenshot?.();
    if (!screenshot) {
      setEmotionData({ dominant: 'Waiting...', scores: {} });
      return;
    }

    setIsDetecting(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/detect_emotion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: screenshot })
      });
      const data = await response.json();
      setEmotionData({
        dominant: typeof data?.dominant === 'string' ? data.dominant : 'N/A',
        scores: (data && (data.scores || {})) || {}
      });
    } catch (e) {
      setEmotionData({ dominant: 'Error', scores: {} });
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

  // Render sorted emotion scores as bars
  const renderEmotionScores = () => {
    const scores = emotionData.scores;
    if (!scores || Object.keys(scores).length === 0) return null;
    const sortedEmotions = Object.entries(scores).sort(([, a], [, b]) => b - a);
    return (
      <div className="scores-container">
        {sortedEmotions.map(([emotion, score]) => (
          <div key={emotion} className="score-item">
            <span>{emotion.charAt(0).toUpperCase() + emotion.slice(1)}</span>
            <div className="score-bar-container">
              <div className="score-bar" style={{ width: `${Number(score).toFixed(1)}%` }}></div>
            </div>
            <span>{Number(score).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="App">
      <h1>Real-Time Emotion Detection</h1>
      <div className="video-container">
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{ ...videoConstraints, width: 480, height: 360 }}
          screenshotQuality={0.9}
          className="webcam"
        />
      </div>
      <h2>Detected Emotion: {emotionData.dominant}</h2>
      {renderEmotionScores()}
    </div>
  );
}

export default App;



# Real-Time Face Emotion Detection Web App

This project is a web-based application that uses your webcam to detect and display human emotions in real-time. The backend is powered by Python, Flask, and the `deepface` library, while the frontend is built with React.

## ✨ Features

- **Real-Time Emotion Detection**: Analyzes video frames from the webcam to identify emotions.
- **Web Interface**: A user-friendly interface built with React to display the webcam feed and the detected emotion.
- **Dominant Emotion Display**: Clearly shows the primary emotion detected (e.g., Happy, Sad, Neutral).
- **Cross-Platform**: Runs in any modern web browser that supports webcam access.

## 🛠️ Tech Stack

- **Backend**: Python, Flask, OpenCV, DeepFace
- **Frontend**: React.js, JavaScript, CSS, `react-webcam`
- **Machine Learning Model**: `deepface` library's pre-trained models.

## 🚀 Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm (or yarn)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/Face-emotions-Detection.git
    cd Face-emotions-Detection
    ```

2.  **Setup the Backend:**
    ```bash
    cd backend
    pip install -r requirements.txt
    ```

3.  **Setup the Frontend:**
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1.  **Start the Backend Server:**
    Open a terminal, navigate to the `backend` folder, and run:
    ```bash
    python app.py
    ```
    The server will start on `http://127.0.0.1:5000`.

2.  **Start the Frontend App:**
    Open another terminal, navigate to the `frontend` folder, and run:
    ```bash
    npm start
    ```
    The React app will open automatically in your browser at `http://localhost:3000`.

## 🤝 How to Use

1.  Open the web application in your browser.
2.  Allow the browser to access your webcam.
3.  Position your face in front of the camera.
4.  The application will display the dominant emotion detected in real-time below the video feed.

## 📜 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.



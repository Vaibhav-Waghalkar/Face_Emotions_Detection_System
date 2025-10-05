from deepface import DeepFace
import cv2

# Initialize the webcam
cap = cv2.VideoCapture(0)

print("Press 'q' to quit the webcam feed.")

while True:
    ret, frame = cap.read()
    if not ret:
        break

    try:
        result = DeepFace.analyze(frame, actions=['emotion'], enforce_detection=False)
        emotion = result[0]['dominant_emotion']
        print("Detected Emotion:", emotion)

        # Display the frame
        cv2.imshow("Face Emotion Detection", frame)

    except Exception as e:
        print("Error:", e)

    # Press 'q' to break the loop and close camera
    if cv2.waitKey(1) & 0xFF == ord('q'):
        print("Quitting...")
        break

# Release the camera and close all windows
cap.release()
cv2.destroyAllWindows()

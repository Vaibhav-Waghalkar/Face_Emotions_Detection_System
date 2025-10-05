from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import cv2
import numpy as np
from deepface import DeepFace


app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001"
]}})


def decode_base64_image(image_base64: str) -> np.ndarray | None:
    """Convert a base64-encoded image (optionally a data URL) to an OpenCV BGR image."""
    if not image_base64:
        return None

    # Handle possible data URL prefix
    if "," in image_base64:
        try:
            image_base64 = image_base64.split(",", 1)[1]
        except Exception:
            pass

    try:
        image_bytes = base64.b64decode(image_base64)
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        return image
    except Exception:
        return None


@app.post("/api/detect_emotion")
def detect_emotion():
    try:
        data = request.get_json(silent=True) or {}
        # basic tracing to diagnose client/server flow
        # Note: avoid printing full image payload
        print("/api/detect_emotion called; has_image=", bool(data.get("image")))
        image_b64 = data.get("image")
        frame = decode_base64_image(image_b64)

        if frame is None:
            print("frame decode failed")
            return jsonify({"dominant": "N/A", "scores": {}}), 200

        # Analyze emotions; enforce_detection=False avoids exceptions when no face is found
        result = DeepFace.analyze(
            img_path=frame,
            actions=['emotion'],
            enforce_detection=False,
            detector_backend='retinaface',
            align=True
        )

        # Prepare unified response structure
        emotion_data = {"dominant": "N/A", "scores": {}}

        # DeepFace may return a list or a dict depending on version/config
        def pick_emotion(obj: dict) -> str:
            # Prefer 'dominant_emotion' if present; otherwise compute max from 'emotion' or 'emotions'
            dom = obj.get("dominant_emotion")
            if dom:
                return str(dom)
            probs = obj.get("emotion") or obj.get("emotions")
            if isinstance(probs, dict) and probs:
                try:
                    top = max(probs.items(), key=lambda kv: kv[1])[0]
                    return top
                except Exception:
                    pass
            return "N/A"

        if isinstance(result, list) and result:
            first_result = result[0]
            emotion_data["dominant"] = pick_emotion(first_result)
            emotion_data["scores"] = first_result.get("emotion", first_result.get("emotions", {})) or {}
        elif isinstance(result, dict):
            emotion_data["dominant"] = pick_emotion(result)
            emotion_data["scores"] = result.get("emotion", result.get("emotions", {})) or {}

        print("detection result:", emotion_data)
        return jsonify(emotion_data), 200
    except Exception as e:
        # swallow exceptions for stability but emit a trace
        print("error in /api/detect_emotion:", str(e))
        return jsonify({"dominant": "N/A", "scores": {}}), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)



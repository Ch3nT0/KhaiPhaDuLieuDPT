import sys
import json
from model_core import EmotionMiner

def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No file path provided"}))
        return

    video_path = sys.argv[1]
    miner = EmotionMiner()
    
    # Thực hiện khai phá đa phương tiện
    video_data = miner.extract_face_emotions(video_path)
    audio_data = miner.extract_audio_features(video_path)
    
    dominant = max(set(video_data), key=video_data.count) if video_data else "N/A"
    
    result = {
        "dominant_emotion": dominant,
        "timeline": video_data,
        "audio_energy": audio_data['energy'],
        "status": "success"
    }
    print(json.dumps(result))

if __name__ == "__main__":
    main()
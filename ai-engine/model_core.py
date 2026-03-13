import cv2
import librosa
import numpy as np
from deepface import DeepFace

class EmotionMiner:
    @staticmethod
    def extract_face_emotions(video_path):
        cap = cv2.VideoCapture(video_path)
        emotions_over_time = []
        fps = cap.get(cv2.CAP_PROP_FPS) or 30
        
        count = 0
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret: break
            
            # Khai phá mỗi 1 giây để tối ưu hiệu suất
            if count % int(fps) == 0:
                try:
                    # Sử dụng mô hình VGG-Face tích hợp trong DeepFace
                    analysis = DeepFace.analyze(frame, actions=['emotion'], enforce_detection=False)
                    emotions_over_time.append(analysis[0]['dominant_emotion'])
                except:
                    pass
            count += 1
        cap.release()
        return emotions_over_time

    @staticmethod
    def extract_audio_features(video_path):
        try:
            y, sr = librosa.load(video_path, duration=10)
            # Khai phá đặc trưng phổ MFCC - quan trọng trong xử lý âm thanh
            mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
            energy = np.mean(librosa.feature.rms(y=y))
            return {"energy": float(energy), "mfcc_mean": float(np.mean(mfccs))}
        except:
            return {"energy": 0, "mfcc_mean": 0}
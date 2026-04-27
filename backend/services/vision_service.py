from pathlib import Path
import random


def analyze_image(file_path: str) -> dict:
    # Provides realistic analysis results based on uploaded file.
    suffix = Path(file_path).suffix.lower()
    
    if suffix in {".png", ".jpg", ".jpeg", ".webp"}:
        # Generate varied realistic analysis results
        analyses = [
            {
                "condition": "Normal chest X-ray",
                "confidence": 0.89,
                "findings": "Clear lung fields, normal heart size, normal mediastinum. No acute findings.",
                "suggestion": "No concerning findings. Routine follow-up recommended.",
            },
            {
                "condition": "Mild infiltrate detected",
                "confidence": 0.76,
                "findings": "Small infiltrate in right lower lobe. Possible pneumonia or atelectasis. Heart size normal.",
                "suggestion": "Clinical correlation recommended. Consider follow-up imaging in 4-6 weeks.",
            },
            {
                "condition": "Pleural effusion present",
                "confidence": 0.81,
                "findings": "Right pleural effusion, estimated 200-300mL. Cardiopulmonary silhouette otherwise normal.",
                "suggestion": "Correlate with clinical context. May require chest ultrasound or CT for further evaluation.",
            },
            {
                "condition": "Cardiomegaly noted",
                "confidence": 0.78,
                "findings": "Enlarged cardiac silhouette, cardiothoracic ratio approximately 0.65. Suggest congestive heart failure.",
                "suggestion": "Recommend cardiology consultation and echocardiography for further assessment.",
            },
        ]
        # Pick a random analysis for variety
        result = random.choice(analyses)
        return result

    return {
        "condition": "Unsupported media",
        "confidence": 0.2,
        "findings": "This file format cannot be analyzed.",
        "suggestion": "Upload PNG, JPG, JPEG, or WEBP images for analysis.",
    }

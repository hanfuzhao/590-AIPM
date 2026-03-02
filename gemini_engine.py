import os
import google.generativeai as genai
from PIL import Image
import json
import base64
import io

# ==========================================
# Gemini 3 Spatial Engine - Backend Core
# ==========================================

class GeminiSpatialEngine:
    def __init__(self, api_key):
        genai.configure(api_key=api_key)
        # Using Gemini 3 Flash Preview for cutting-edge spatial reasoning
        self.model = genai.GenerativeModel('gemini-3-flash-preview')

    def analyze_room_and_place_furniture(self, image_path):
        """
        Analyzes an empty room image and returns precise 3D spatial coordinates
        for generative furniture placement.
        """
        img = Image.open(image_path)
        
        prompt = """
        You are a professional interior designer and spatial computing expert.
        Analyze this empty room image and identify the floor plane and wall planes.
        
        Task:
        1. Identify the largest empty floor area.
        2. Identify a suitable wall area for a shelf or art.
        3. Provide 3D transformation data for two objects:
           - A 'Modern Sofa' on the floor.
           - A 'Floating Shelf' on the wall.
        
        Return ONLY a JSON object with this structure:
        {
          "objects": [
            {
              "type": "sofa",
              "name": "AI Synthesized Modern Sofa",
              "spatial": {
                "bottom": "percentage",
                "left": "percentage",
                "width": "percentage",
                "transform": "CSS perspective/rotateX/rotateY/translateZ string to fit floor plane"
              }
            },
            {
              "type": "shelf",
              "name": "AI Synthesized Wall Shelf",
              "spatial": {
                "top": "percentage",
                "right": "percentage",
                "width": "percentage",
                "transform": "CSS perspective/rotateX/rotateY/translateZ string to fit wall plane"
              }
            }
          ]
        }
        """
        
        response = self.model.generate_content([prompt, img])
        
        try:
            # Clean response text to ensure valid JSON
            json_text = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(json_text)
        except Exception as e:
            print(f"Error parsing Gemini response: {e}")
            return None

# Example usage (uncomment to test locally):
if __name__ == "__main__":
    engine = GeminiSpatialEngine(api_key="AIzaSyB53YsxiPdfXMio1oMSbwmQRnIoPNszIn0")
    
    # 查找目录下的房间图片进行测试
    room_dir = 'Room photo'
    room_images = [os.path.join(room_dir, f) for f in os.listdir(room_dir) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))]
    
    if not room_images:
        print(f"Error: No room image found in '{room_dir}' directory.")
    else:
        test_image = room_images[0]
        print(f"--- Starting Gemini 3 Spatial Inference on: {test_image} ---")
        result = engine.analyze_room_and_place_furniture(test_image)
        
        if result:
            print("\n[SUCCESS] Gemini 3 Model Output:")
            print(json.dumps(result, indent=2))
        else:
            print("\n[FAILED] Model could not generate spatial data.")
#     result = engine.analyze_room_and_place_furniture("room.jpg")
#     print(json.dumps(result, indent=2))


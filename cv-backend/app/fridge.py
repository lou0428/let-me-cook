from flask import Blueprint, jsonify, request, redirect, make_response
import cv2
import numpy as np
import base64

from inference import get_model
import supervision as sv
import open_clip
import faiss
import torch
from PIL import Image

clip_model, _, preprocess = open_clip.create_model_and_transforms('ViT-B-32', pretrained='laion2b_s34b_b79k')
tokenizer = open_clip.get_tokenizer('ViT-B-32')

device = 'cuda' if torch.cuda.is_available() else 'cpu'
clip_model = clip_model.to(device).eval()

# Load ingredients
labels = []

with open('./app/ingredients.txt', 'r', encoding='utf-8') as f:
    for line in f:
        ingredient = line.strip()
        if ingredient:  # Ensure the line is not empty
            labels.append(ingredient)

text_tokens = tokenizer(labels).to(device)

# Encode text to get label embeddings
with torch.no_grad():
    text_feats = clip_model.encode_text(text_tokens)
    text_feats /= text_feats.norm(dim=-1, keepdim=True)
    text_feats = text_feats.cpu().numpy()

# Build FAISS index
index = faiss.IndexFlatIP(text_feats.shape[1])
index.add(text_feats)


model = get_model(model_id = "food-detect-kyzt0/4")

fridge = Blueprint('fridge', __name__)

@fridge.route('/scan_items', methods=['POST'])
def scan_items():
    # take in a base 64 640x640 image
    data = request.json.get('image')
    if not data:
        return jsonify({'error': 'No image provided'}), 400
    try:
        # Decode the base64 image
        img_data = base64.b64decode(data)
        np_img = np.frombuffer(img_data, np.uint8)
        img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({'error': 'Invalid image data'}), 400
        
        # Resize the image to 640x640
        img = cv2.resize(img, (640, 640))

        # Run inference
        results = model.infer(img)[0]

        if results is None:
            return jsonify({'error': 'No results found'}), 404
        
        # return bounding boxes (no labels)
        boxes = []
        for pred in results.predictions:
            x_center, y_center, w, h = pred.x, pred.y, pred.width, pred.height
            x1 = int((x_center - w / 2) * img.shape[1])
            y1 = int((y_center - h / 2) * img.shape[0])
            x2 = int((x_center + w / 2) * img.shape[1])
            y2 = int((y_center + h / 2) * img.shape[0])
            boxes.append({
                'x1': x1,
                'y1': y1,
                'x2': x2,
                'y2': y2
            })
        return jsonify({'boxes': boxes}), 200
    except cv2.error as e:
        return jsonify({'error': 'OpenCV error: ' + str(e)}), 500
    except ValueError as e:
        return jsonify({'error': 'Value error: ' + str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
@fridge.route('/classify_item', methods=['POST'])
def classify_item():
    data = request.json.get('image')
    if not data:
        return jsonify({'error': 'No image provided'}), 400
    try:
        # Decode the base64 image
        img_data = base64.b64decode(data)
        np_img = np.frombuffer(img_data, np.uint8)
        img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

        if img is None:
            return jsonify({'error': 'Invalid image data'}), 400
        
        img = Image.fromarray(img[..., ::-1])  # Convert BGR to RGB for PIL

        # Preprocess the image for CLIP
        if img.size != (224, 224):
            img = img.resize((224, 224), Image.LANCZOS)

        img_tensor = preprocess(img).unsqueeze(0).to(device)

        # Get CLIP features
        with torch.no_grad():
            img_features = clip_model.encode_image(img_tensor)

        # Normalize features
        img_features /= img_features.norm(dim=-1, keepdim=True)

        # Convert to numpy array
        img_features_np = img_features.cpu().numpy()

        # Search the FAISS index
        score, idx = index.search(img_features_np, 1)

        # Return the top result
        if score[0][0] < 0.1:  # Threshold for confidence
            return jsonify({'error': 'No matching ingredient found'}), 404
        ingredient = labels[idx[0][0]]
        return jsonify({'ingredient': ingredient, 'confidence': float(score[0][0])}), 200
    except cv2.error as e:
        return jsonify({'error': 'OpenCV error: ' + str(e)}), 500
    except ValueError as e:
        return jsonify({'error': 'Value error: ' + str(e)}), 400
    # except Exception as e:
    #     return jsonify({'error': str(e)}), 500
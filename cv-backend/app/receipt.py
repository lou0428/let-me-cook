from flask import Blueprint, jsonify, request, redirect, make_response
from veryfi import Client
import base64
import numpy as np
import cv2
from PIL import Image
from io import BytesIO

from inference import get_model
from roboflow import Roboflow

client_id = 'vrfeezMahjAtx4g7KrODyH42tL3b5WSMpCgi89N'
client_secret = 'DadDntrIfj7R4wkmOtXAFl2jiNErZzguP2eSkE4lunaWXfge5SUHEwXgyPwgWegjr5HsesdHrOmVpKeo4jMfZV5n0Wt13A6C4GuZWNB8ZHCbHfBTA4YmgSysusxS3wAR'
username = 'tparu001k'
api_key = '154f398763b427520e4b6ee0ac9f550b'

veryfi_client = Client(client_id, client_secret, username, api_key)

categories = ['Grocery']



# load receipt outline model
rf = Roboflow(api_key="oIFzTne0aJ2CZdRJUzWv")
model = get_model(model_id = "invoices-detection/2")


receipt = Blueprint('receipt', __name__)

@receipt.route('/scan_receipt', methods=['POST'])
def scan_receipt():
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
        
        # save the image to "tmp.jpg"
        tmp_image_path = 'tmp.jpg'
        cv2.imwrite(tmp_image_path, img)

        document_json = veryfi_client.process_document(
            "tmp.jpg",
            categories=categories
        )

        if not document_json:
            return jsonify({'error': 'No results found'}), 404
        # Return the processed receipt data
        return jsonify(document_json), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
@receipt.route('/receipt_outline', methods=['POST'])
def receipt_outline():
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
        
        # Convert to PIL Image for Roboflow
        pil_image = Image.fromarray(img[..., ::-1])  # Convert BGR to RGB

        pil_image = pil_image.resize((640, 640), Image.LANCZOS)  # Resize to 640x640

        # Run inference
        results = model.infer(pil_image)[0]  # Run inference

        masks = []
        for pred in results.predictions:
            points = pred.points

            mask = []

            for point in points:
                # Assuming points are in the format (x, y)
                x = point.x
                y = point.y
                mask.append((x, y))
            
            masks.append(mask)

        if not masks:
            return jsonify({'error': 'No results found'}), 404
        
        results = {
            'masks': masks
        }

        if not results:
            return jsonify({'error': 'No results found'}), 404
        
        return jsonify(results), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
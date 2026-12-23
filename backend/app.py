from flask import Flask, request, jsonify
from flask_cors import CORS
import yolov7_utils  # Your model code

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    img_b64 = data['image']
    letter = yolov7_utils.predict_letter(img_b64)
    return jsonify({'letter': letter})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)

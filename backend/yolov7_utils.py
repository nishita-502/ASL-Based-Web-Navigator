import base64
import io
import sys
import torch
from PIL import Image
import numpy as np

# Add yolov7 repo to path
sys.path.append('./yolov7')

from models.experimental import attempt_load
from utils.general import non_max_suppression, scale_coords
from utils.torch_utils import select_device

# Load model
device = select_device('cpu')  
model = attempt_load('best.pt', map_location=device)
model.eval()

# Map class indices to ASL letters (only the ones your model can detect)
# Update these indices based on your training data order
CLASS_TO_LETTER = {
    0: 'A',  # Adjust these indices based on your training
    1: 'B', 
    2: 'K',
    3: 'L',
    4: 'M', 
    5: 'N',
    6: 'O',
    7: 'P',
    8: 'Q',
    9: 'R',
    10: 'S',
    11: 'T',
    12: 'C',
    13: 'U',
    14: 'V',
    15: 'W',
    16: 'X',
    17: 'Y',
    18: 'Z',
    19: 'D',
    20: 'E',
    21: 'F',
    22: 'G',
    23: 'H',
    24: 'I',
    25: 'J',
}

def predict_letter(img_b64):
    # Decode base64 image
    img_bytes = base64.b64decode(img_b64)
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    img = img.resize((640, 640))  # YOLOv7 default size

    # Preprocess
    img_np = np.array(img)
    img_np = img_np[:, :, ::-1].transpose(2, 0, 1)  # BGR, CHW
    img_np = np.ascontiguousarray(img_np)
    img_tensor = torch.from_numpy(img_np).float() / 255.0
    img_tensor = img_tensor.unsqueeze(0).to(device)

    # Inference
    with torch.no_grad():
        pred = model(img_tensor)[0]
        pred = non_max_suppression(pred, 0.25, 0.45, classes=None, agnostic=False)

    if pred[0] is not None and len(pred[0]):
        # Take the highest confidence detection
        best = pred[0][0]
        class_idx = int(best[-1])
        letter = CLASS_TO_LETTER.get(class_idx, "")
        print(f"Predicted letter: {letter}")
        return letter
    return ""
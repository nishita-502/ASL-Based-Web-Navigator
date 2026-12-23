# ASL-Based Web Navigation System

A Chrome extension that enables web navigation using American Sign Language (ASL) gestures captured through your webcam. It uses a custom-trained YOLOv7 model to detect ASL letters and translate them into browser actions.

## Features

- **Real-time ASL detection** from the webcam feed using YOLOv7
- **Hands-free web navigation** using hand gestures
- **Chrome extension** interface
- **Flask backend** API for gesture recognition

## Supported Gestures

| ASL Letter | Action |
|------------|--------|
| **U** | Go Back |
| **O** | Go Forward |
| **C** | Reload Page |
| **L** | Scroll Up |
| **K** | Scroll Down |
| **W** | Go to Top |

## Project Structure

```
ASL-Based-Web-Navigator/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── yolov7_utils.py        # Model loading and inference
│   ├── best.pt                # Trained weights (not committed)
│   ├── requirements.txt       # Backend dependencies
│   └── yolov7/                # YOLOv7 framework files
├── extension/
│   ├── manifest.json          # Extension manifest
│   ├── popup.html             # Popup interface
│   ├── popup.js               # Popup functionality
│   ├── popup.css              # Popup styling
│   ├── content.js             # Page navigation actions
│   ├── background.js          # Background script
│   └── utils/                 # Utility functions
└── requirements.txt           # Project dependencies
```

## Prerequisites

- Python 3.8 or higher
- Chrome browser
- Webcam
- CUDA-compatible GPU (optional, for faster inference)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/nishita-502/ASL-Based-Web-Navigator.git
cd ASL-Based-Web-Navigator
```

### 2. Set up the Python environment

```bash
python -m venv env

# Windows
env\Scripts\activate
# macOS/Linux
source env/bin/activate

pip install -r requirements.txt
```

### 3. Add the model weights

The trained model file `best.pt` is required to run inference and is not included in this repository. Place it at `backend/best.pt`. You can train your own using the [training notebook](#model-training).

### 4. Install the Chrome extension

1. Open `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the `extension/` folder

## Usage

1. Start the backend server (runs on `http://localhost:5000`):

   ```bash
   cd backend
   python app.py
   ```

2. Click the ASL Web Navigator extension icon in Chrome.
3. Click **Start ASL Navigation** to begin webcam streaming.
4. Show one of the supported ASL letters to the camera.

## Model Training

The model was trained in Google Colab to recognise the ASL letters A–Z.

- Training repository: [nishita-502/yoloV7_ASL](https://github.com/nishita-502/yoloV7_ASL)
- Notebook: [Open in Colab](https://colab.research.google.com/github/nishita-502/yoloV7_ASL/blob/main/Fixed_ASL_ATOZ_YOLOv7.ipynb)

After training, download your `best.pt` and place it in `backend/`.

## Technical Details

- **Frontend:** Chrome extension with popup and content scripts
- **Backend:** Flask API with a `/predict` endpoint
- **Communication:** HTTP POST requests between extension and backend
- **Model:** Custom-trained YOLOv7
- **Input size:** 640×640 pixels
- **Classes:** 26 ASL letters (A–Z)
- **Confidence threshold:** 0.25
- **NMS threshold:** 0.45

## Customization

To add or change gestures:

1. Check the `CLASS_TO_LETTER` mapping in `backend/yolov7_utils.py`
2. Update the cases in `extension/content.js`
3. Update the signs guide in `extension/popup.html`

## Troubleshooting

- **Webcam not working:** check that camera permission is granted to the extension
- **No detection:** check that the backend is running on port 5000 and `best.pt` is in place
- **Poor detection:** use good lighting and clear hand gestures

## License

See [LICENSE](LICENSE).

## Acknowledgments

- YOLOv7 for object detection
- Flask for the backend API
- Chrome Extension APIs for browser integration
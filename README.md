# ASL-Based Web Navigation System

A Chrome extension that enables web navigation using American Sign Language (ASL) gestures captured through your webcam. This system uses computer vision and machine learning to detect ASL letters and translate them into web navigation actions.

## Features

- **Real-time ASL Detection**: Uses YOLOv7 model to detect ASL letters from webcam feed
- **Web Navigation**: Control browser navigation using hand gestures
- **Chrome Extension**: Seamless integration with Chrome browser
- **Flask Backend**: Python-based API for gesture recognition
- **Low Latency**: Optimized for real-time performance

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
ASL_Based_web_nav_system/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── yolov7_utils.py        # YOLOv7 model integration
│   ├── best.pt                # Local trained model weights (not committed)
│   ├── requirements.txt       # Python dependencies
│   └── yolov7/               # YOLOv7 framework files
├── extension/
│   ├── manifest.json          # Chrome extension manifest
│   ├── popup.html            # Extension popup interface
│   ├── popup.js              # Popup functionality
│   ├── popup.css             # Popup styling
│   ├── content.js            # Content script for web navigation
│   ├── background.js         # Background script
│   └── utils/                # Utility functions
├── env/                      # Local Python virtual environment (ignored by Git)
└── requirements.txt          # Project dependencies
```

## Prerequisites

- Python 3.8 or higher
- Chrome browser
- Webcam
- CUDA-compatible GPU (optional, for faster inference)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ASL_Based_web_nav_system
```

### 2. Set Up Python Environment

```bash
# Create virtual environment
python -m venv env

# Activate virtual environment
# On Windows:
env\Scripts\activate
# On macOS/Linux:
source env/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Install Chrome Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `extension/` folder from this project
5. The extension should now appear in your extensions list

## Usage

### 1. Start the Backend Server

```bash
# Navigate to backend directory
cd backend

# Start Flask server
python app.py
```

The server will start on `http://localhost:5000`

The trained model file `backend/best.pt` is required to run inference, but is
not included in GitHub because it is larger than GitHub's regular file-size
limit. Obtain the project model separately and place it at that path before
starting the backend.

### 2. Use the Chrome Extension

1. Click the ASL Web Navigator extension icon in Chrome
2. Click "Start ASL Navigation" to begin webcam streaming
3. Show ASL letters to your webcam to navigate:
   - **U** - Go back in browser history
   - **O** - Go forward in browser history
   - **C** - Reload current page
   - **L** - Scroll up
   - **K** - Scroll down
   - **W** - Scroll to top of page

### 3. Troubleshooting

- **Webcam not working**: Ensure camera permissions are granted to the extension
- **No detection**: Check that the backend server is running on port 5000
- **Poor detection**: Ensure good lighting and clear hand gestures
- **Extension not loading**: Verify all files are in the correct directory structure

## Technical Details

### Architecture

- **Frontend**: Chrome extension with popup interface and content scripts
- **Backend**: Flask API with YOLOv7 model for gesture recognition
- **Communication**: HTTP POST requests between extension and backend
- **Model**: Custom-trained YOLOv7 model for ASL letter detection

### Key Components

#### Chrome Extension
- `popup.html/js`: User interface for starting webcam
- `content.js`: Handles web navigation actions
- `manifest.json`: Extension configuration

#### Backend API
- `app.py`: Flask server with `/predict` endpoint
- `yolov7_utils.py`: Model loading and inference
- `best.pt`: Trained YOLOv7 model weights

### Model Information

- **Framework**: YOLOv7
- **Input Size**: 640x640 pixels
- **Classes**: 26 ASL letters (A-Z)
- **Confidence Threshold**: 0.25
- **NMS Threshold**: 0.45

## Development

### Adding New Gestures

1. Train the model on new ASL letters
2. Update `CLASS_TO_LETTER` mapping in `backend/yolov7_utils.py`
3. Add new cases in `extension/content.js`
4. Update the signs guide in `extension/popup.html`

### Customizing Actions

Modify the switch statement in `extension/content.js`:

```javascript
switch (letter) {
  case 'U': 
    // Custom action here
    break;
  // Add more cases...
}
```

### Model Training

To train on your own ASL dataset:

1. Prepare dataset in YOLO format
2. Configure training parameters in `yolov7/data/coco.yaml`
3. Run training: `python yolov7/train.py`
4. Replace `best.pt` with your trained model

## Performance Optimization

- **GPU Acceleration**: Use CUDA for faster inference
- **Model Optimization**: Consider model quantization for deployment
- **Caching**: Implement result caching for repeated gestures
- **Batch Processing**: Process multiple frames simultaneously

## Security Considerations

- **HTTPS**: Use HTTPS in production for secure communication
- **Input Validation**: Validate all inputs to prevent injection attacks
- **Rate Limiting**: Implement rate limiting on API endpoints
- **Privacy**: Ensure webcam data is not stored or transmitted unnecessarily

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Publish the source to GitHub

GitHub stores this project's source code; it does not run the Flask/YOLOv7
backend. The current Chrome extension sends requests to `localhost:5000`, so
publishing the repository alone does not make the app available to other
users. A public deployment also needs a Python host for the backend, the model
weights, and an HTTPS backend URL configured in the extension.

Before committing, remove already-tracked local/generated files from Git's
index. This keeps the files on your computer while ensuring the ignore rules
take effect:

```bash
git rm -r --cached --ignore-unmatch env backend/__pycache__
git rm --cached --ignore-unmatch backend/best.pt
```

Then review and push the source. This repository already has an `origin` remote
and uses the `main` branch:

```bash
git status --short
git add .
git status --short
git commit -m "Prepare project for GitHub"
git push -u origin main
```

For a new GitHub repository, create an empty repository on GitHub, add it as
`origin`, then push:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

Check `git status --short` before committing and make sure no model weights,
virtual environment, secrets, or private data are included. If a large file
was committed in earlier history, `.gitignore` does not remove it from that
history; use Git LFS or clean the history before pushing to a new repository.

## License

[Add your license information here]

## Acknowledgments

- YOLOv7 framework for object detection
- Flask for the backend API
- Chrome Extension APIs for browser integration

## Support

For issues and questions:
- Check the troubleshooting section above
- Review the technical documentation
- Open an issue on the repository

---

**Note**: This system requires a trained YOLOv7 model (`best.pt`) that has been trained on ASL letter datasets. The model file is not included in this repository due to size constraints. 
const video = document.getElementById('webcam');
const statusDiv = document.getElementById('status');
let streaming = false;
let lastLetter = null;
let lastActionTime = 0;
const ACTION_COOLDOWN = 700;

async function startWebcam() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  video.srcObject = stream;
  streaming = true;
  statusDiv.textContent = "Streaming...";
  requestAnimationFrame(processFrame);
}

async function processFrame() {
  // Only proceed if the video is streaming and has valid dimensions
  if (!streaming || video.videoWidth === 0 || video.videoHeight === 0) {
    requestAnimationFrame(processFrame);
    return;
  }
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL('image/jpeg');
  const base64 = dataUrl.split(',')[1];

  try {
    const res = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: base64 })
    });
    const { letter } = await res.json();
    const now = Date.now();
    if (letter && (letter !== lastLetter || now - lastActionTime > ACTION_COOLDOWN)) {
      lastLetter = letter;
      lastActionTime = now;
      statusDiv.textContent = `Detected: ${letter}`;
      chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { letter });
      });
    }
  } catch (e) {
    statusDiv.textContent = "Error: " + e.message;
  }
  requestAnimationFrame(processFrame);
}

document.getElementById('start-btn').onclick = startWebcam;

# Farmer Detector (frontend)

Small demo that runs an ImageNet MobileNet model in the browser using TensorFlow.js to show top predictions and a simple heuristic for "farmer" detection.

Quick start

1. Open a terminal in this folder and run a simple HTTP server (recommended):

```powershell
python -m http.server 8000
```

2. In your browser open: http://localhost:8000

Notes
- This demo uses a heuristic on top of ImageNet labels; it is not a robust "farmer" classifier.
- For production accuracy, train a dedicated model with labeled farmer/non-farmer data.

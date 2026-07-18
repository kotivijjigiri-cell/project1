let model = null;

const imageInput = document.getElementById('imageInput');
const previewImg = document.getElementById('previewImg');
const detectBtn = document.getElementById('detectBtn');
const resultsEl = document.getElementById('results');

async function loadModel() {
  resultsEl.innerHTML = 'Loading model...';
  model = await mobilenet.load();
  resultsEl.innerHTML = 'Model loaded. Choose an image.';
}

imageInput.addEventListener('change', (ev) => {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  previewImg.src = url;
  previewImg.onload = () => { URL.revokeObjectURL(url); };
  detectBtn.disabled = false;
  resultsEl.innerHTML = '';
});

detectBtn.addEventListener('click', async () => {
  if (!model) return;
  resultsEl.innerHTML = 'Detecting...';
  try {
    const predictions = await model.classify(previewImg, 5);
    renderPredictions(predictions);
  } catch (err) {
    resultsEl.innerText = 'Error during detection: ' + err.message;
  }
});

function renderPredictions(predictions) {
  resultsEl.innerHTML = '';
  if (!predictions || predictions.length === 0) {
    resultsEl.innerText = 'No predictions.';
    return;
  }

  // Simple heuristic: check if any label contains farmer-related words
  const farmerKeywords = ['farmer','agricultur','farm','field','hay'];
  let farmerScore = 0;

  predictions.forEach(p => {
    const name = p.className.toLowerCase();
    const score = p.probability || p.prob || 0;
    const el = document.createElement('div');
    el.className = 'prediction';
    el.innerHTML = `<div>${p.className}</div><div>${(score*100).toFixed(1)}%</div>`;
    resultsEl.appendChild(el);

    if (farmerKeywords.some(k => name.includes(k))) {
      farmerScore = Math.max(farmerScore, score);
    }
  });

  const status = document.createElement('div');
  status.style.marginTop = '10px';
  status.className = 'status';
  if (farmerScore > 0.25) {
    status.innerText = 'Farmer detected (heuristic)';
  } else {
    status.innerText = 'Farmer not detected — check top predictions.';
  }
  resultsEl.appendChild(status);
}

loadModel();

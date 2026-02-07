const URL = 'https://raw.githubusercontent.com/SoliSpirit/v2ray-configs/refs/heads/main/all_configs.txt';
const COUNT = 9;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function loadProxies() {
  fetch(URL + '?t=' + Date.now())
    .then(r => r.text())
    .then(text => {
      const list = text
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean);

      shuffle(list);

      const boxes = document.querySelectorAll('.link-box');

      boxes.forEach((box, i) => {
        box.textContent = list[i] || '—';
      });
    })
    .catch(() => {
      document.querySelectorAll('.link-box').forEach(box => {
        box.textContent = 'خطا';
      });
    });
}

loadProxies();
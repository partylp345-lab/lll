// Toggle message open/close
function toggleMsg() {
  const msg = document.getElementById('msg');
  const btn = document.getElementById('btn');
  const icon = document.getElementById('btn-icon');
  const text = document.getElementById('btn-text');
  const isOpen = msg.style.display === 'block';

  if (isOpen) {
    msg.style.display = 'none';
    icon.textContent = '📖';
    text.textContent = 'ກົດເພື່ອອ່ານຂໍ້ຄວາມ';
    btn.classList.remove('open');
  } else {
    msg.style.display = 'block';
    icon.textContent = '✕';
    text.textContent = 'ປິດຂໍ້ຄວາມ';
    btn.classList.add('open');
    spawnHearts();
  }
}

// Spawn floating hearts when message opens
function spawnHearts() {
  const container = document.getElementById('hearts');
  for (let i = 0; i < 8; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.style.cssText = `
      left: ${10 + Math.random() * 80}%;
      bottom: 0;
      --dur: ${6 + Math.random() * 6}s;
      --delay: ${Math.random() * 2}s;
      transform: rotate(-45deg) scale(${0.5 + Math.random()});
      background: ${Math.random() > 0.5 ? '#f4c0d1' : '#afa9ec'};
    `;
    container.appendChild(h);
    setTimeout(() => h.remove(), 14000);
  }
}

// Ambient idle hearts
setInterval(() => {
  const container = document.getElementById('hearts');
  const h = document.createElement('div');
  h.className = 'heart';
  h.style.cssText = `
    left: ${5 + Math.random() * 90}%;
    bottom: 0;
    --dur: ${10 + Math.random() * 8}s;
    --delay: 0s;
    transform: rotate(-45deg) scale(${0.3 + Math.random() * 0.5});
    background: ${Math.random() > 0.5 ? '#fce8f0' : '#eeedfe'};
    opacity: 0.4;
  `;
  container.appendChild(h);
  setTimeout(() => h.remove(), 20000);
}, 3000);
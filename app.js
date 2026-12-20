(() => {
  const clockEl = document.getElementById('live-clock');
  const vpEl = document.getElementById('viewport-info');
  const resultEl = document.getElementById('ping-result');
  const btn = document.getElementById('ping-btn');
  let count = 0;

  function tick() {
    clockEl.textContent = new Date().toLocaleTimeString();
  }
  function updateViewport() {
    vpEl.textContent = `Viewport: ${window.innerWidth}×${window.innerHeight}px`;
  }
  btn.addEventListener('click', () => {
    count += 1;
    resultEl.textContent = `OK #${count} · ${new Date().toISOString().slice(11, 19)}Z`;
  });
  tick();
  updateViewport();
  setInterval(tick, 1000);
  window.addEventListener('resize', updateViewport);
})();

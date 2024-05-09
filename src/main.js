import './style.css'

function fitCanvas(canvas) {
  const parent = canvas.parentElement
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = parent.clientWidth
  const h = parent.clientHeight
  canvas.width = Math.floor(w * dpr)
  canvas.height = Math.floor(h * dpr)
  canvas.style.width = w + 'px'
  canvas.style.height = h + 'px'
  const ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { ctx, w, h, dpr }
}


function mountShell() {
  const app = document.getElementById('app')
  app.innerHTML = `
    <header class="bar">
      <h1>Sombrero</h1>
      <div class="meta"><div>Vapor: <strong id="stat-vapor">0</strong></div><div>Platforms: <strong id="stat-plat">0</strong></div><div>Storm: <strong id="stat-storm">0</strong></div></div>
    </header>
    <div class="stage-wrap">
      <canvas id="stage"></canvas>
      <div class="overlay show" id="overlay">
        <div class="card">
          <h2>Sombrero</h2>
          <p>Weave cloud platforms with limited vapor. Storms rewrite open air. Cross the sky without falling through gaps.</p>
          <div class="row">
            <button class="btn" id="btn-start" type="button">Start</button>
          </div>
        </div>
      </div>
    </div>
    <footer class="bar">
      <span id="status">Ready</span>
      <button class="btn" id="btn-reset" type="button">Reset</button>
    </footer>
  `
  return {
    canvas: document.getElementById('stage'),
    overlay: document.getElementById('overlay'),
    status: document.getElementById('status'),
    btnStart: document.getElementById('btn-start'),

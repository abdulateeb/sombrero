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
    btnReset: document.getElementById('btn-reset'),
    setStat(id, value) {
      const el = document.getElementById(id)
      if (el) el.textContent = String(value)
    }
  }
}

const state = { running: false, vapor: 16, platforms: [], px: 80, py: 0, vy: 0, storm: 0, goalX: 0 }
let ui, ctx, W, H
function reset() {
  state.vapor = 16
  state.platforms = [{ x: 40, y: 0, w: 100 }, { x: 200, y: -40, w: 80 }]
  state.px = 80; state.py = -20; state.vy = 0; state.storm = 0; state.goalX = 0
  sync()
}
function sync() {
  ui.setStat('stat-vapor', state.vapor)
  ui.setStat('stat-plat', state.platforms.length)
  ui.setStat('stat-storm', Math.floor(state.storm))
}
function onGround() {
  for (const p of state.platforms) {
    if (state.px > p.x && state.px < p.x + p.w && Math.abs(state.py - p.y) < 8 && state.vy >= 0) {
      state.py = p.y; state.vy = 0; return true
    }
  }
  return false
}
function update(dt) {
  if (!state.running) return
  state.vy += 90 * dt
  state.py += state.vy * dt
  const grounded = onGround()
  state.storm += dt
  if (state.storm > 7) {
    state.storm = 0
    state.platforms = state.platforms.filter(() => Math.random() > 0.25)
    if (state.platforms.length < 2) state.platforms.push({ x: state.px - 20, y: state.py + 30, w: 70 })
    ui.status.textContent = 'Storm shear rewrote platforms'
    sync()
  }
  if (state.px > state.goalX) state.goalX = state.px
  if (state.goalX > 900 && grounded) {
    state.running = false
    ui.status.textContent = 'Far sky reached.'
    ui.overlay.classList.add('show')

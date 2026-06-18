import { createService } from 'headlo'

const propKey = import.meta.env.VITE_HEADLO_PROP_KEY ?? ''
const propApi = import.meta.env.VITE_HEADLO_API_URL  ?? 'http://localhost:8787'

const prop = createService({ publishableKey: propKey, url: propApi })

document.getElementById('api-url').textContent = propApi

// ── helpers ──────────────────────────────────────────────────────────────────

function loadScript(src) {
  if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.onload  = resolve
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
}

function showResult(el, text) {
  el.style.display = 'block'
  el.textContent = text
}

// ── PROP Service ──────────────────────────────────────────────────────────────

const serviceResult = document.getElementById('service-result')

document.getElementById('btn-manifest').addEventListener('click', async (e) => {
  e.target.disabled = true
  showResult(serviceResult, 'Loading…')
  try {
    const json = await prop.service('headlo-auth', 'v1').manifest()
    showResult(serviceResult, JSON.stringify(json, null, 2))
  } catch (err) {
    showResult(serviceResult, String(err))
  } finally {
    e.target.disabled = false
  }
})

document.getElementById('btn-bundle-url').addEventListener('click', async (e) => {
  e.target.disabled = true
  showResult(serviceResult, 'Loading…')
  try {
    const url  = prop.service('headlo-auth', 'v1').bundleUrl()
    const text = await fetch(url).then(r => r.text())
    showResult(serviceResult, text.slice(0, 800) + (text.length > 800 ? '\n…' : ''))
  } catch (err) {
    showResult(serviceResult, String(err))
  } finally {
    e.target.disabled = false
  }
})

// ── PROP Component ────────────────────────────────────────────────────────────

const componentStatus = document.getElementById('component-status')
const componentBox    = document.getElementById('component-box')
const componentResult = document.getElementById('component-result')

async function loadComponent() {
  try {
    const { def } = await prop.component('headlo-auth-button').def()
    const reactVersion = def?.react_version ?? '19'

    await loadScript(`${propApi}/v1/prop/dist/react/${reactVersion}/bundle`)
    await loadScript(`${propApi}/v1/prop/component/headlo-auth-button/bundle`)

    componentStatus.className = 'ok'
    componentStatus.textContent = '✓ bundle loaded — custom element registered'
    componentBox.style.display = 'block'
  } catch (err) {
    componentStatus.className = 'err'
    componentStatus.textContent = String(err)
  }
}

document.getElementById('btn-def').addEventListener('click', async (e) => {
  e.target.disabled = true
  showResult(componentResult, 'Loading…')
  try {
    const json = await prop.component('headlo-auth-button').def()
    showResult(componentResult, JSON.stringify(json, null, 2))
  } catch (err) {
    showResult(componentResult, String(err))
  } finally {
    e.target.disabled = false
  }
})

loadComponent()

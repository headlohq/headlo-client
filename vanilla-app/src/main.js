import { createService } from 'headlo'

const prop = createService({
  publishableKey: import.meta.env.VITE_HEADLO_PROP_KEY,
  url:            import.meta.env.VITE_HEADLO_API_URL,
})

document.getElementById('btn-manifest').addEventListener('click', async () => {
  const pre = document.getElementById('result')
  pre.style.display = 'block'
  pre.textContent = 'Loading…'
  try {
    const json = await prop.service('headlo-auth', 'v1').manifest()
    pre.textContent = JSON.stringify(json, null, 2)
  } catch (e) {
    pre.textContent = String(e)
  }
})

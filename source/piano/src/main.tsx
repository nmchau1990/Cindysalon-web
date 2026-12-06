import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { getLang } from './i18n'
import { audioCtx } from './audio/engine'
import { applyDevice } from './store/device'

applyDevice()

// iPhone/iPad: âm thanh & micro chỉ chạy sau lần chạm đầu tiên
const unlock = () => { try { void audioCtx().resume() } catch { /* */ } }
window.addEventListener('pointerdown', unlock, { capture: true })
window.addEventListener('keydown', unlock, { capture: true })

document.documentElement.lang = getLang()
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js') })
}

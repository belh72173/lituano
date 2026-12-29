import { Component, StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@flaticon/flaticon-uicons/css/bold/rounded.css'
import '@fontsource-variable/figtree'
import '@fontsource-variable/bricolage-grotesque'
import './index.css'
import App from './App.tsx'
import { registerServiceWorker } from './lib/pwa.ts'

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="p-8 text-center">
        <p className="font-bold">Algo ha fallado.</p>
        <p className="mt-2">Tu progreso está guardado.</p>
        <button type="button" className="mt-4 rounded-2xl bg-accent px-6 py-3 font-bold text-white" onClick={() => { location.hash = '/inicio'; location.reload() }}>Volver a cargar</button>
      </div>
    )
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
registerServiceWorker()

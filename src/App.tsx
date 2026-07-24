import { lazy, Suspense } from 'react'
import OverlayUI from './ui/OverlayUI'
import LoadingScreen from './ui/LoadingScreen'

const Scene = lazy(() => import('./scene/Scene'))

function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <OverlayUI />
      <LoadingScreen />
    </>
  )
}

export default App

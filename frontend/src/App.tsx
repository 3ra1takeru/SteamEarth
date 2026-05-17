import { useState, useEffect } from 'react'
import Purchase from './pages/Purchase'
import Checkin from './pages/Checkin'

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Simple Hash Router: #/purchase or #/checkin
  if (currentPath.startsWith('#/checkin')) {
    return <Checkin />
  }

  // Default to Purchase
  return <Purchase />
}

export default App

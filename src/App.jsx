import { useState } from 'react'
import ChatInterface from './components/ChatInterface'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <ChatInterface darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  )
}

export default App

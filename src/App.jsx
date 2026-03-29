import { useState } from 'react'
import './App.css'
import MusicMoodPlayer from './components/MusicMoodPlayer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <MusicMoodPlayer></MusicMoodPlayer>
    </>
  )
}

export default App

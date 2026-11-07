import { useState } from 'react'
import './app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'

function App() {
  const [windowsState, setWindowsState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })
  const [minimizedState, setMinimizedState] = useState({})

  const openWindow = (windowName) => {
    setWindowsState((state) => ({ ...state, [windowName]: true }))
    setMinimizedState((state) => ({ ...state, [windowName]: false }))
  }

  const minimizeWindow = (windowName) => {
    setWindowsState((state) => ({ ...state, [windowName]: false }))
    setMinimizedState((state) => ({ ...state, [windowName]: true }))
  }

  return (
    <main>
      <Nav />
      <Dock minimizedState={minimizedState} onOpen={openWindow} />
      {windowsState.github && <Github windowName="github" setWindowsState={setWindowsState} onMinimize={minimizeWindow} />}
      {windowsState.note && <Note windowName="note" setWindowsState={setWindowsState} onMinimize={minimizeWindow} />}
      {windowsState.resume && <Resume windowName="resume" setWindowsState={setWindowsState} onMinimize={minimizeWindow} />}
      {windowsState.spotify && <Spotify windowName="spotify" setWindowsState={setWindowsState} onMinimize={minimizeWindow} />}
      {windowsState.cli && <Cli windowName="cli" setWindowsState={setWindowsState} onMinimize={minimizeWindow} />}
    </main>
  )
}

export default App

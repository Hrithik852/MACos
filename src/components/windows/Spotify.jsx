import React from 'react'
import MacWindow from './MacWindow'
import './spotify.scss'

const Spotify = ({ windowName, setWindowsState, onMinimize }) => (
  <MacWindow width="25vw" windowName={windowName} setWindowsState={setWindowsState} onMinimize={onMinimize}>
    <div className="spotify-window">
      <iframe title="Spotify playlist" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
    </div>
  </MacWindow>
)

export default Spotify

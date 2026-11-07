import React, { useState } from 'react'
import { Rnd } from 'react-rnd'
import './window.scss'

const MacWindow = ({ children, width = '40vw', height = '40vh', windowName, setWindowsState, onMinimize }) => {
  const [maximized, setMaximized] = useState(false)
  const [windowSize, setWindowSize] = useState({ width, height })
  const [windowPosition, setWindowPosition] = useState({ x: 300, y: 200 })
  const [restoredGeometry, setRestoredGeometry] = useState(null)

  const toggleMaximize = () => {
    if (maximized) {
      setWindowSize(restoredGeometry.size)
      setWindowPosition(restoredGeometry.position)
      setRestoredGeometry(null)
    } else {
      setRestoredGeometry({ size: windowSize, position: windowPosition })
      setWindowSize({
        width: Math.max(window.innerWidth - 32, 280),
        height: Math.max(window.innerHeight - 96, 220)
      })
      setWindowPosition({ x: 16, y: 48 })
    }
    setMaximized((current) => !current)
  }

  return (
    <Rnd
      size={windowSize}
      position={windowPosition}
      onDragStop={(_, data) => setWindowPosition({ x: data.x, y: data.y })}
      onResizeStop={(_, __, ref, ___, position) => {
        setWindowSize({ width: ref.offsetWidth, height: ref.offsetHeight })
        setWindowPosition(position)
      }}
      minWidth={280}
      minHeight={220}
      enableResizing={!maximized}
      disableDragging={maximized}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <button type="button" onClick={() => setWindowsState((state) => ({ ...state, [windowName]: false }))} className="dot red" aria-label="Close window" />
            <button type="button" onClick={() => onMinimize(windowName)} className="dot yellow" aria-label="Minimize window" />
            <button type="button" onClick={toggleMaximize} className="dot green" aria-label={maximized ? 'Restore window size' : 'Maximize window'} />
          </div>
          <div className="title"><p>hrithiksuresh852 - zsh</p></div>
        </div>
        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  )
}

export default MacWindow

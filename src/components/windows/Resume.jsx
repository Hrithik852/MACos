import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({ windowName, setWindowsState, onMinimize }) => (
  <MacWindow windowName={windowName} setWindowsState={setWindowsState} onMinimize={onMinimize}>
    <div className="resume-window"><embed src="/resume.pdf" frameBorder="0" /></div>
  </MacWindow>
)

export default Resume

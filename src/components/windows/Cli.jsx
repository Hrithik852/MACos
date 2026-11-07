import React from 'react'
import Terminal from 'react-console-emulator'
import MacWindow from './MacWindow'
import './cli.scss'

const Cli = ({ windowName, setWindowsState, onMinimize }) => {
  const commands = {
    about: { description: 'About me', usage: 'about', fn: () => 'I am a full-stack web developer passionate about building modern web applications with React, Node.js, and cloud technologies.' },
    skills: { description: 'List technical skills', usage: 'skills', fn: () => 'Frontend: React, Vue.js, Vanilla JS, Sass, HTML/CSS\nBackend: Node.js, Express, Python\nDatabases: MongoDB, MySQL\nTools: Git, Docker, Vite\n' },
    projects: { description: 'View my projects', usage: 'projects', fn: () => '1. MACos - React + Vite\n2.  Advanced Microservices - node.js\n3. Student Faculty Feedback Management - MERN\n' },
    contact: { description: 'Get contact information', usage: 'contact', fn: () => 'Email: hrithiksuresh852@gmail.com\nPhone: +91 7356147208\nLocation: kerala,india' },
    github: { description: 'Open GitHub profile', usage: 'github', fn: () => { window.open('https://github.com/hrithik852', '_blank'); return 'Opening GitHub...' } },
    resume: { description: 'Download resume', usage: 'resume', fn: () => 'Resume download started...' },
    echo: { description: 'Echo a passed string', usage: 'echo <string>', fn: (...args) => args.join(' ') }
  }
  const welcomeMessage = 'Welcome to My Portfolio CLI!\n\nHello! Welcome to my interactive portfolio.\nType "help" to see all available commands.'

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState} onMinimize={onMinimize}>
      <div className="cli-window">
        <Terminal commands={commands} welcomeMessage={welcomeMessage} promptLabel="hrithiksuresh852:~$" promptLabelStyle={{ color: '#00ff00' }} />
      </div>
    </MacWindow>
  )
}

export default Cli

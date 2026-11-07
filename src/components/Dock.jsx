import './dock.scss'

const Dock = ({ minimizedState, onOpen }) => {
  return (
    <footer className="dock" aria-label="Dock">
      <button onClick={() => onOpen('github')} className="icon github" aria-label="Open GitHub"><img src="/doc-icons/github.svg" alt="" />{minimizedState.github && <span className="running-dot" />}</button>
      <button onClick={() => onOpen('note')} className="icon note" aria-label="Open Notes"><img src="/doc-icons/note.svg" alt="" />{minimizedState.note && <span className="running-dot" />}</button>
      <button onClick={() => onOpen('resume')} className="icon pdf" aria-label="Open Resume"><img src="/doc-icons/pdf.svg" alt="" />{minimizedState.resume && <span className="running-dot" />}</button>
      <button onClick={() => window.open('https://calendar.google.com/', '_blank')} className="icon calendar" aria-label="Open Calendar"><img src="/doc-icons/calendar.svg" alt="" /></button>
      <button onClick={() => onOpen('spotify')} className="icon spotify" aria-label="Open Spotify"><img src="/doc-icons/spotify.svg" alt="" />{minimizedState.spotify && <span className="running-dot" />}</button>
      <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hrithiksuresh852%40gmail.com" target="_blank" rel="noreferrer" className="icon mail" aria-label="Compose email"><img src="/doc-icons/mail.svg" alt="" /></a>
      <button onClick={() => window.open('https://www.linkedin.com/in/hrithik-suresh-bba90a2bb/', '_blank', 'noopener,noreferrer')} className="icon link" aria-label="Open GitHub profile"><img src="/doc-icons/link.svg" alt="" /></button>
      <button onClick={() => onOpen('cli')} className="icon cli" aria-label="Open Terminal"><img src="/doc-icons/cli.svg" alt="" />{minimizedState.cli && <span className="running-dot" />}</button>
    </footer>
  )
}

export default Dock

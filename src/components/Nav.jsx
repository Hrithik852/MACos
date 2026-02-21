import DateTime from './DateTime'
import './nav.scss'
const Nav = () => {

  return (
    <nav>
        <div className="left">
            <div className="apple-icon">
                <img src="./nav-icons/apple.svg" alt="" />
            </div>
            <div className="nav-item">
                <p>Hrithik Suresh</p>
            </div>
            <div className="nav-items">
                <p>File</p>
            </div>
            <div className="nav-items">
                <p>Window</p>
            </div>
            <div className="nav-items">
                <p>Terminal</p>
            </div>
        </div>
        <div className="right">
            <div className="wifi-icon">
                <img src="./nav-icons/wifi.svg" alt="" />
            </div>
            <DateTime/>
        </div>
    </nav>
  )
}

export default Nav

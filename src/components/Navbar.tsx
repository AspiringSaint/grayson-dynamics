import logo from '../assets/logo.png';

export default function Navbar() {
    return (
        <div className="navbar">
            <div className="navbar-logo">
                <img src={logo} alt="Grayson Dynamics Logo" className="brand-logo" />
                <p className="brand-name">Grayson</p>
            </div>
            <div className="navbar-items">
                <ul>
                    <li>About</li>
                    <li>Solutions</li>
                    <li>Contact Us</li>
                </ul>
            </div>
        </div>
    )
}
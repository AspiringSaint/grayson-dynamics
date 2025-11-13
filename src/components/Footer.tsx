import Tribox from "./Tribox";

import logo from '../assets/logo.png';

export default function Footer() {
    return (
        <div className="footer">
            <div className="upper">
                <div className="footer-left">
                    <div className="logo">
                        <img src={logo} alt='Business Logo' height={50} width={75} />
                        <div className="business-name">
                            <p>Grayson Dynamics</p>
                            <p className="scope">Software Development Services</p>
                        </div>
                    </div>
                    <p className="motto">Smarter Software. Seamless systems</p>
                    <p>
                        End-to-end tech solutions designed to simplify, scale, and your business
                    </p>
                </div>
                <div className="footer-right">
                    <div>
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>Solutions</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <p>inquiry@graysondynamics.com</p>
                        <p>Montalban Rizal, Philippines</p>
                    </div>
                </div>
            </div>

            <div className="lower">
                <Tribox />
                <p>© 2025 Grayson Dynamics Inc. All rights reserved. Privacy Policy | Terms of Service</p>
            </div>
        </div >
    )
}
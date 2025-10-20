import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="Yummy Logo" className="footer-logo" />
            <p className="footer-description">Delicious food delivered to your doorstep. Experience the best flavors from your favorite restaurants.</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="Facebook" />
                <img src={assets.twitter_icon} alt="Twitter" />
                <img src={assets.linkedin_icon} alt="LinkedIn" />
            </div>
        </div>
        <div className="footer-content-center">
            <h3>Company</h3>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h3>Get In Touch</h3>
            <ul>
                <li>📞 +91 88308 93392</li>
                <li>✉️ contact@yummy.com</li>
            </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">Copyright 2024 © Yummy.com - All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer

import React from "react";
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import "../styles/Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>💎 ElectroHub</h3>
                    <p>Nguồn đáng tin cậy của bạn cho các thiết bị điện tử và tiện ích chất lượng. Chúng tôi cung cấp những sản phẩm tốt nhất với giá cả tuyệt vời.</p>
                </div>

                <div className="footer-section">
                    <h3>📞 Contact</h3>
                    <p>
                        <FiMail size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                        contact@electrohub.com
                    </p>
                    <p>
                        <FiPhone size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                        0123456789
                    </p>
                    
                </div>

                <div className="footer-section">
                    <h3>🌐 Follow Us</h3>
                    <div className="social-links">
                        <a href="#" title="Facebook">
                            <FiFacebook size={20} />
                        </a>
                        <a href="#" title="Twitter">
                            <FiTwitter size={20} />
                        </a>
                        <a href="#" title="Instagram">
                            <FiInstagram size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {currentYear} ElectroHub. All rights reserved. | Privacy Policy | Terms of Service</p>
            </div>
        </footer>
    );
};

export default Footer;

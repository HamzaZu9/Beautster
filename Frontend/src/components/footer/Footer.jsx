import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container footer__container--two">
                {/* Brand */}
                <div className="footer__col">
                    <h3 className="footer__brand">Beautster</h3>
                    <p className="footer__text">
                        Book beauty appointments in minutes — hair, nails, massage, and more.
                    </p>
                </div>

                {/* Support */}
                <div className="footer__col">
                    <h4 className="footer__title">Support</h4>
                    <div className="footer__contact">
                        <p><span>Email:</span> zubaidihamza@gmail.com</p>
                        <p><span>Phone:</span> +962 7 81278466</p>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <p>© {new Date().getFullYear()} Beautster. All rights reserved.</p>
            </div>
        </footer>
    );
}

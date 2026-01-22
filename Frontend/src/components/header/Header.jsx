import { Link } from "react-router-dom";
import "./Header.css";
export default function Header({ onBook, onLogin, onSignup }) {
  return (
    <header >
      <div className="logo">
        <Link to="/">
          <h1>Beautster <span>for Women</span></h1>
        </Link>
      </div>

      <nav>
        <button type="button" onClick={() => onBook("hair")}>
          Hair Style
        </button>

        <button type="button" onClick={() => onBook("massage")}>
          Massage
        </button>

        <button type="button" onClick={() => onBook("nails")}>
          Nails
        </button>

        <button type="button" onClick={() => onBook("face-body")}>
          Face &amp; Body
        </button>
      </nav>

      <div className="login">
        <button type="button" onClick={onSignup}>SignUp</button>
        <button type="button" onClick={onLogin}>Login</button>
      </div>
    </header>
  );
}
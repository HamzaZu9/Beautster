import { useEffect, useState } from "react";
import "./AuthModal.css";

export default function AuthModal({ isOpen, mode, onClose, onSwitchMode }) {
    const isLogin = mode === "login";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // (Signup فقط)
    const [name, setName] = useState("");

    // إذا المودال انفتح، صفّر الحقول
    useEffect(() => {
        if (!isOpen) return;
        setEmail("");
        setPassword("");
        setName("");
    }, [isOpen, mode]);

    // قفل بالـ ESC
    useEffect(() => {
        if (!isOpen) return;

        function onKeyDown(e) {
            if (e.key === "Escape") onClose?.();
        }

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    // منع سكرول الصفحة
    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = original;
        };
    }, [isOpen]);

    if (!isOpen) return null;

    function handleOverlayClick(e) {
        if (e.target === e.currentTarget) onClose?.();
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (isLogin) {
            console.log("LOGIN:", { email, password });
            alert("Login (demo). Check console.");
        } else {
            console.log("SIGNUP:", { name, email, password });
            alert("Signup (demo). Check console.");
        }

        onClose?.();
    }

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-card" role="dialog" aria-modal="true">
                <div className="modal-header">
                    <h2 className="modal-title">{isLogin ? "Log In" : "Sign Up"}</h2>
                    <button type="button" className="modal-close" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <label className="field">
                            <span>Name</span>
                            <input
                                value={name}
                                placeholder="e.g., Haifa Wahbe"
                                onChange={(e) => setName(e.target.value)} required />
                        </label>
                    )}

                    <label className="field">
                        <span>Email</span>
                        <input
                            type="email"
                            value={email}
                            placeholder="e.g., name@example.com"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Password</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </label>

                    <button className="primary-btn" type="submit">
                        {isLogin ? "Log In" : "Create account"}
                    </button>

                    <div style={{ textAlign: "center" }}>
                        {isLogin ? (
                            <button
                                type="button"
                                className="link-btn"
                                onClick={() => onSwitchMode?.("signup")}
                            >
                                Don&apos;t have an account? Sign up
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="link-btn"
                                onClick={() => onSwitchMode?.("login")}
                            >
                                Already have an account? Log in
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

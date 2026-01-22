import { Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/header/Header.jsx";
import Footer from "@/components/footer/Footer.jsx";
import BookingModal from "@/components/booking/BookingModal.jsx";
import AuthModal from "@/components/auth/AuthModal.jsx";

export default function Layout() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [selectedService, setSelectedService] = useState("hair");

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");

    function openBooking(serviceKey) {
        setSelectedService(serviceKey);
        setIsBookingOpen(true);
    }

    function closeBooking() {
        setIsBookingOpen(false);
    }

    function openAuth(mode) {
        setAuthMode(mode);
        setIsAuthOpen(true);
    }

    function closeAuth() {
        setIsAuthOpen(false);
    }

    function switchAuthMode(mode) {
        setAuthMode(mode);
    }

    return (
        <div className="app-shell">
            <Header
                onBook={openBooking}
                onLogin={() => openAuth("login")}
                onSignup={() => openAuth("signup")}
            />

            <main className="app-main">
                <Outlet context={{ onBook: openBooking }} />
            </main>

            <Footer />

            <BookingModal
                isOpen={isBookingOpen}
                service={selectedService}
                onClose={closeBooking}
            />

            <AuthModal
                isOpen={isAuthOpen}
                mode={authMode}
                onClose={closeAuth}
                onSwitchMode={switchAuthMode}
            />
        </div>
    );
}

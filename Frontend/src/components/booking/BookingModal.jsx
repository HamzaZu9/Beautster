import { useEffect, useState } from "react";
import "./BookingModal.css";
const SERVICES = [
    { value: "hair", label: "Hair Style" },
    { value: "massage", label: "Massage" },
    { value: "nails", label: "Nails" },
    { value: "face-body", label: "Face & Body" },
];

const CITIES = ["Amman", "Zarqa", "Irbid", "Aqaba"];

const TIMES = [
    "10:00", "10:30",
    "11:00", "11:30",
    "12:00", "12:30",
    "13:00", "13:30",
    "14:00", "14:30",
];

export default function BookingModal({ isOpen, service, onClose }) {
    const [serviceValue, setServiceValue] = useState(service || "hair");
    const [city, setCity] = useState(CITIES[0]);
    const [date, setDate] = useState("");
    const [time, setTime] = useState(TIMES[0]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    /* Sync service when modal opens */
    useEffect(() => {
        if (isOpen) setServiceValue(service || "hair");
    }, [isOpen, service]);

    /* Lock body scroll */
    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = original;
        };
    }, [isOpen]);

    /* Close on ESC */
    useEffect(() => {
        if (!isOpen) return;
        function onKeyDown(e) {
            if (e.key === "Escape") handleClose();
        }
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    if (!isOpen) return null;

    function resetForm(nextService) {
        setServiceValue(nextService || "hair");
        setCity(CITIES[0]);
        setDate("");
        setTime(TIMES[0]);
        setName("");
        setPhone("");
    }

    function handleClose() {
        resetForm(service);
        onClose?.();
    }

    function handleOverlayClick(e) {
        if (e.target === e.currentTarget) handleClose();
    }

    function handleSubmit(e) {
        e.preventDefault();

        const payload = {
            service: serviceValue,
            city,
            date,
            time,
            name,
            phone,
        };

        console.log("Booking payload:", payload);
        alert("Booking submitted (demo). Check console.");

        handleClose();
    }

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-card" role="dialog" aria-modal="true">
                <div className="modal-header">
                    <h2 className="modal-title">Book an appointment</h2>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={handleClose}
                    >
                        ✕
                    </button>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    <label className="field">
                        <span>Service</span>
                        <select
                            value={serviceValue}
                            onChange={(e) => setServiceValue(e.target.value)}
                        >
                            {SERVICES.map((s) => (
                                <option key={s.value} value={s.value}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="field">
                        <span>City</span>
                        <select
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        >
                            {CITIES.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="field">
                        <span>Date</span>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Time</span>
                        <select
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        >
                            {TIMES.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="field">
                        <span>Your name</span>
                        <input
                            value={name}
                            placeholder="e.g., Haifa Wahbe"
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Phone</span>
                        <input
                            value={phone}
                            placeholder="07XXXXXXXX"
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </label>

                    <button className="primary-btn" type="submit">
                        Confirm booking
                    </button>
                </form>
            </div>
        </div>
    );
}

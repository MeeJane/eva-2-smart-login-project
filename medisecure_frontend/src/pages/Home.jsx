import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/theme.css";

function Home() {
    const navigate = useNavigate();

    return (
        <>
            <Navbar />

            <div className="home-hero">
                <h1 className="brand">MediSecure+</h1>
                <p className="tagline">Your Health, Secured Digitally</p>

                <button className="btn-primary" onClick={() => navigate("/login")}>
                    Login to Continue
                </button>
            </div>

            <div className="home-about">
                <h2>About MediSecure+</h2>
                <p>
                    MediSecure+ is a secure healthcare portal designed to protect patient
                    data and provide seamless digital access to medical information. Our
                    platform ensures that only authenticated users can access sensitive
                    health records using advanced JWT-based authentication.
                </p>

                <p>
                    With MediSecure+, patients can securely log in, view their dashboard,
                    and manage their health information with confidence. We focus on
                    privacy, security, and ease of use.
                </p>
            </div>

            <Footer />
        </>
    );
}

export default Home;
import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar-custom">
            <h3 className="logo" onClick={() => navigate("/")}>
                MediSecure+
            </h3>

            {token ? (
                <button className="btn-logout" onClick={handleLogout}>
                    Logout
                </button>
            ) : (
                <button className="btn-logout" onClick={() => navigate("/login")}>
                    Login
                </button>
            )}
        </nav>
    );
}

export default Navbar;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import "../styles/theme.css";

function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();   // 🔥 VERY IMPORTANT

        try {
            const res = await loginUser(form);

            console.log("LOGIN RESPONSE:", res.data);

            localStorage.setItem("token", res.data.access);

            console.log("TOKEN:", localStorage.getItem("token"));

            navigate("/dashboard");

        } catch (err) {
            console.log("LOGIN ERROR:", err.response?.data || err);
            setError("Invalid username or password");
        }
    };

    return (
        <div className="home-container">
            <div className="home-top-btn">
                <button
                    className="btn-home"
                    onClick={() => navigate("/")}
                >
                    ← Home
                </button>
            </div>
            <div className="home-card">

                <h2 className="brand">Login</h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        className="form-control mb-2"
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="form-control mb-3"
                        onChange={handleChange}
                    />

                    <button type="submit" className="btn-primary w-100">
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
}

export default Login;
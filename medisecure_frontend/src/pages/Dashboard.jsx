import { useEffect, useState } from "react";
import { getDashboard } from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/theme.css";

function Dashboard() {


    const navigate = useNavigate();   // ✅ ADD THIS
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        getDashboard(token)
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log("Dashboard error:", err.response);
                localStorage.removeItem("token");
                navigate("/login");
            });
    }, [navigate]);

    if (loading) {
        return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
    }
    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="dashboard-wrapper">

                    {/* Welcome Section */}
                    <div className="dashboard-header">
                        <h2>Welcome, {data.full_name || "Patient"}</h2>
                        <p>Your health overview at a glance</p>
                    </div>

                    {/* Info Cards */}
                    <div className="dashboard-grid">

                        <div className="info-card">
                            <h5>Age</h5>
                            <p>{data.age || "-"}</p>
                        </div>

                        <div className="info-card">
                            <h5>Blood Group</h5>
                            <p>{data.blood_group || "-"}</p>
                        </div>

                        <div className="info-card">
                            <h5>Condition</h5>
                            <p>{data.condition || "-"}</p>
                        </div>

                    </div>

                </div>
            </div>

            <Footer />
        </>
    );
}

export default Dashboard;
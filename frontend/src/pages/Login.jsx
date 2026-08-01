import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await login(email, password);

            navigate("/dashboard");

        } catch (err) {

            alert("Invalid email or password");

        } finally {

            setLoading(false);

        }
    };

    return (

        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh"
        }}>

            <form
                onSubmit={handleLogin}
                style={{
                    width: 350,
                    display: "flex",
                    flexDirection: "column",
                    gap: 15
                }}
            >

                <h1>AI Project Management Agent</h1>

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button disabled={loading}>

                    {loading ? "Signing In..." : "Login"}

                </button>

            </form>

        </div>

    );
}
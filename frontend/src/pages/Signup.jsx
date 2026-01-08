import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const { setUser } = useAuth();

    const submit = async (e) => {
        e.preventDefault();

        try {
            await api.post("/auth/register", form);

            const me = await api.get("/auth/me");   // 🔥 get user from cookie
            setUser(me.data);                       // 🔥 update global auth state

            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
        }
    };


    return (
        <form onSubmit={submit} style={{ maxWidth: 300, margin: "auto" }}>
            <h2>Signup</h2>

            <input
                placeholder="Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
            />

            <input
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
            />

            <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
            />

            <button>Signup</button>
        </form>
    );
}

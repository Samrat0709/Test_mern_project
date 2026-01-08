import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, setUser } = useAuth();

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <div>
      <h1>Welcome {user?.name}</h1>
      <p><b>Email:</b> {user?.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

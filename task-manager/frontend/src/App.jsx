import { useState } from "react";
import axios from "axios";
import Tasks from "./Tasks.jsx";
export default function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(localStorage.getItem("name"));

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const url = isLogin ? "/api/auth/login" : "/api/auth/register";
      const { data } = await axios.post(url, form);
      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.name);
        setUser(data.name);
        setMessage("");
      } else {
        setMessage(data.message);
        setIsLogin(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Kuch galat ho gaya");
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  if (user)
    return (
      <div>
        <h2>Welcome, {user}</h2>
        <Tasks />
        <button onClick={logout}>Logout</button>
      </div>
    );

  return (
    <div>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={submit}>
        {!isLogin && <input name="name" placeholder="Name" onChange={change} />}
        <input name="email" type="email" placeholder="Email" onChange={change} />
        <input name="password" type="password" placeholder="Password" onChange={change} />
        <button>{isLogin ? "Login" : "Register"}</button>
      </form>
      <p>{message}</p>
<button onClick={() => { setIsLogin(!isLogin); setMessage(""); }}>
          {isLogin ? "Naya account banayein" : "Pehle se account hai? Login"}
      </button>
    </div>
  );
}

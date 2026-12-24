import { useEffect, useState } from "react";
import axios from "axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  };

  const run = async (action) => {
    try {
      if (action) await action();
      const { data } = await axios.get("/api/tasks", config);
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Kuch galat ho gaya");
    }
  };

  useEffect(() => {
    run();
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    run(async () => {
      await axios.post("/api/tasks", { title }, config);
      setTitle("");
    });
  };

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          placeholder="Naya task likhein"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button>Add</button>
      </form>
      <p>{error}</p>

      {tasks.length === 0 && <p>Abhi koi task nahi hai</p>}

      {tasks.map((t) => (
        <div key={t._id}>
          <input
            type="checkbox"
            checked={t.done}
            onChange={() =>
              run(() => axios.put(`/api/tasks/${t._id}`, { done: !t.done }, config))
            }
          />
          <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
            {" "}{t.title}{" "}
          </span>
          <button onClick={() => run(() => axios.delete(`/api/tasks/${t._id}`, config))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
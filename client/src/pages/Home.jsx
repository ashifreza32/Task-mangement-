import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { getTasks } from "../services/taskService";
import "../styles/home.css";


const Home = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
  try {
    const response = await getTasks();

    console.log(response);

    setTasks(response.data.data);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
     <h1 className="page-title">
  Task management system
</h1>

<p className="home-subtitle">
Manage your daily tasks efficiently.
</p>
      <TaskForm fetchTasks={fetchTasks} />

      <TaskList tasks={tasks} fetchTasks={fetchTasks} />
    </div>
  );
};

export default Home;
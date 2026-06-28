import { deleteTask } from "../services/taskService";
import { Link } from "react-router-dom";
import "../styles/taskCard.css";


const TaskCard = ({ task, fetchTasks }) => {
  const handleDelete = async () => {
    try {
      await deleteTask(task._id);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div className="task-card">
    <h2 className="task-title">{task.title}</h2>

    <p className="task-description">
      {task.description}
    </p>

    <div className="task-info">
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Priority:</strong> {task.priority}</p>
      <p><strong>Category:</strong> {task.category}</p>
    </div>

    <div className="task-buttons">
      <Link to={`/edit/${task._id}`}>
        <button className="edit-btn">
          Edit
        </button>
      </Link>

      <button
        className="delete-btn"
        onClick={handleDelete}
      >
        Delete
      </button>
    </div>
  </div>
);
};

export default TaskCard;
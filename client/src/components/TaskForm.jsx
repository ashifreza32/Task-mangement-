import { useState } from "react";
import toast from "react-hot-toast";
import { createTask } from "../services/taskService";
import "../styles/taskForm.css";

const TaskForm = ({ fetchTasks }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    category: "General",
    dueDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    if (formData.title.length > 100) {
      toast.error("Title cannot exceed 100 characters");
      return;
    }

    try {
      setLoading(true);

      await createTask(formData);

      toast.success("Task created successfully");

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        category: "General",
        dueDate: "",
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={formData.title}
        onChange={handleChange}
        required
        maxLength={100}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
      />

      <button
        type="submit"
        disabled={loading}
        className="submit-btn"
      >
        {loading ? "Creating..." : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
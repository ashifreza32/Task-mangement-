import TaskCard from "./TaskCard";

const TaskList = ({ tasks, fetchTasks }) => {
  if (tasks.length === 0) {
    return <h3>No Tasks Found</h3>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          fetchTasks={fetchTasks}
        />
      ))}
    </div>
  );
};

export default TaskList;
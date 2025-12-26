import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/actions";

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      <span style={{ textDecoration: task.isDone ? "line-through" : "" }}>
        {task.description}
      </span>

      <button onClick={() => {
        const newDesc = prompt("Edit task", task.description);
        if (newDesc) dispatch(editTask(task.id, newDesc));
      }}>
        Edit
      </button>
    </div>
  );
};

export default Task;

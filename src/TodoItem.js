import React from "react";

function TodoItem({ task, index, deleteTask, toggleComplete, updateTask }) {
  return (
    <>
      <li style={{ margin: "10px" }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(index)}
        />
        {/* <span
          style={{ textDecoration: task.completed ? "line-through" : "none" }}
        >
          {task.text}
        </span> */}
        <input
        type="text"
        value={task.text}
        onChange={(e) => updateTask(index, e.target.value)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginLeft: "10px",
        }}
      />
        <button
          onClick={() => deleteTask(index)}
          style={{ marginLeft: "10px" }}
        >❌</button>
      </li>
    </>
  );
}

export default TodoItem;

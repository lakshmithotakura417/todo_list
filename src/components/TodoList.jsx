import React, { useState } from "react";
import "../App.css";
const TodoList = ({
  todoList,
  filterdTodoList,
  setFilterdTodoList,
  todo,
  setTodo,
}) => {
  const [taskId, setTaskId] = useState(null);
  const checkFunction = (id) => {
    setTaskId(id);
  };
  const deleteFunction = (id) => {
    let result = filterdTodoList.filter((eachItem, index) => {
      return eachItem.id !== id;
    });
    setFilterdTodoList(result);
  };
  const editTodo = (id) => {
    let editableItem = filterdTodoList.find((eachTodo, index) => {
      return eachTodo.id === id;
    });
    setTodo({
      id: editableItem.id,
      name: editableItem.name,
    });
  };
  return (
    <div className="w-full">
      {filterdTodoList.map((eachTodo, index) => {
        const { id, name } = eachTodo;
        return (
          <div
            key={index}
            className="bg-[#F7EDE2] my-[10px] w-full border-1 flex justify-between rounded p-2"
          >
            {name}
            <div className="flex gap-4">
              <span
                className="cursor-pointer"
                onClick={() => checkFunction(id)}
              >
                {id == taskId ? "\u2714" : "\u25CB"}
              </span>
              <span className="cursor-pointer" onClick={() => editTodo(id)}>
                {"\u{270F}"}
              </span>

              <span
                onClick={() => deleteFunction(id)}
                className="cursor-pointer"
              >
                {" "}
                {"\u{1F5D1}"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default TodoList;

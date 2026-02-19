import React, { useState } from "react";
import "../App.css";
import TodoList from "./TodoList";
const TodoForm = () => {
  const [todo, setTodo] = useState({ id: "", name: "" });
  const [todoList, setTodoList] = useState([]);
  const [filterdTodoList, setFilterdTodoList] = useState([]);

  const todoFunction = (e) => {
    setTodo({ ...todo, id: new Date().getTime(), name: e.target.value });
  };
  const addToList = (e) => {
    e.preventDefault();
    let duplicatedata = todoList.some((eachTodo) => {
      return eachTodo.name.toLowerCase() === todo.name.toLowerCase();
    });
    if (duplicatedata) {
      return alert("todo already exsists");
    } else if (todo.name == "") {
      return alert("enter todo before add");
    } else {
      setTodoList([...todoList, todo]);
      setFilterdTodoList([...filterdTodoList, todo]);
    }

    setTodo({
      id: "",
      name: "",
    });
  };

  return (
    <div className="w-full pt-[10px] md:p-0">
      <h1 className="text-center text-4xl font-bold font-sans pt-[30px]">
        Todo Form
      </h1>
      <div className="flex justify-center items-center py-[20px] ">
        <form className="flex flex-col gap-[20px]  border-1 w-[500px]  bg-[#FEFEE3] border-cyan-950 rounded p-[50px]">
          <input
            type="text"
            value={todo.name}
            onChange={todoFunction}
            placeholder="enter todo text"
            className="border-2 border-amber-400 p-2 rounded w-full"
          />
          <button
            onClick={addToList}
            className={`border-1 border-blue-600 hover:scale-110 bg-blue-950 capitalize text-white p-2 rounded w-fit text-center`}
          >
            add todo
          </button>
        </form>
      </div>
      <div className=" max-w-[990px] mx-auto pb-[20px]">
        <TodoList
          todoList={todoList}
          filterdTodoList={filterdTodoList}
          setFilterdTodoList={setFilterdTodoList}
          todo={todo}
          setTodo={setTodo}
        />
      </div>
    </div>
  );
};
export default TodoForm;

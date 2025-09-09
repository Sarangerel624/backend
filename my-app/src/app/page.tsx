"use client";
import { METHODS } from "http";
import { ChangeEvent, useEffect, useState } from "react";

type TodoType = {
  task: string;
  isDone: boolean;
};

type TodoTypeList = {
  task: string;
  isDone: boolean;
  _id: string;
};

const Page = () => {
  const [todos, setTodos] = useState<TodoType>({
    task: "",
    isDone: false,
  });
  const [liststodo, setListTodo] = useState<TodoTypeList[]>([]);
  const handleValues = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    if (name === "task") {
      setTodos((prev) => {
        return { ...prev, task: value };
      });
    }
    if (name === "check") {
      let isDone = false;
      if (value === "on") {
        isDone = true;
      }
      setTodos((prev) => {
        return { ...prev, isDone: isDone };
      });
    }
  };
  console.log(todos);
  const addTodo = async () => {
    await fetch(" http://localhost:8080/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        task: todos.task,
        isDone: todos.isDone,
      }),
    });
  };
  const listTodo = async () => {
    const todoos = await fetch("http://localhost:8080/todoLists", {
      method: "GET",
    });
    const data = await todoos.json();
    setListTodo(data);
  };
  useEffect(() => {
    listTodo();
  }, []);
  console.log(liststodo);

  const deleteTask = async (todoId: string) => {
    await fetch(`http://localhost:8080/todo/delete/${todoId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    await listTodo();
  };

  return (
    <div>
      <div className="flex justify-center mt-30">
        <input
          className="border border-b-blue-950 w-60 h-10 bg-blue-200 rounded-2xl p-1.5"
          placeholder="write a task"
          name="task"
          onChange={(e) => handleValues(e)}
        />
        <div>
          <input
            type="checkbox"
            className="border border-b-blue-950 w-20 h-10 bg-blue-300 "
            name="check"
            onChange={(e) => handleValues(e)}
          />
        </div>

        <button
          onClick={addTodo}
          className="border border-b-blue-900 rounded-2xl bg-blue-300 hover:bg-blue-400 p-1.5"
        >
          add button
        </button>
      </div>
      <div>
        {liststodo?.map((user) => {
          return (
            <div key={user._id} className="flex justify-center mt-4">
              <div>
                <div className="border border-b-blue-950 w-60 h-9 rounded-2xl p-1 pl-3 mr-43">
                  {user.task}
                  <button
                    className="border-red-500 bg-red-400 ml-12  h-7"
                    onClick={() => deleteTask(user._id)}
                  >
                    delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;

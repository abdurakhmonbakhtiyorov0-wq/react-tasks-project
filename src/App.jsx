import { useEffect, useState } from "react";
import { Moon, Sun, X } from "lucide-react";

import "./App.css";

function App() {
  const [filter, setFilter] = useState("all");
  const [inputVal, setInputVal] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [theme, setTheme] = useState(localStorage.getItem("theme"));
  const [completed, setCompleted] = useState(false);
  const CangeTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  console.log(completed, "completed");

  const handleTasks = (e) => {
    e.preventDefault();
    if (inputVal.trim() === "") return;

    const newItem = {
      id: Date.now(),
      text: inputVal.trim(),
      completed: false,
    };
    setTasks([...tasks, newItem]);
    setInputVal("");
  };

  console.log(tasks);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const deleteTasks = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // для 'all'
  });

  return (
    <div className="h-full bg-base-300">
      <div
        className={`bg-cover bg-center bg-no-repeat h-67 pt-16.5! ${
          theme === "light"
            ? "bg-[url(https://frontend-mentor-challenge-todo-app.vercel.app/assets/bg-desktop-light-SHSqJE5_.jpg)]"
            : "bg-[url(https://frontend-mentor-challenge-todo-app.vercel.app/assets/bg-desktop-dark-8wLzvfIa.jpg)]"
        }`}
      >
        <div className="max-w-135  mx-auto!">
          <div className="flex items-center justify-between">
            <h1 className="text-[48px] tracking-[20px] font-bold text-base-100">
              TODO
            </h1>
            <button onClick={CangeTheme}>
              {theme === "light" ? (
                <Moon color="#ffff" />
              ) : (
                <Sun color="#000000" />
              )}
            </button>
          </div>
          <form className="mt-7.5!" action="" onSubmit={handleTasks}>
            <div className="flex w-135 h-12.5 items-center bg-base-100 rounded-md">
              <input className="mx-4.5! checkbox" type="checkbox" />
              <input
                className="outline-none h-12.5 w-full text-[#4d5670] font-semibold"
                type="text"
                maxLength={28}
                placeholder="Create a new todo..."
                onChange={(e) => setInputVal(e.target.value)}
                value={inputVal}
              />
            </div>
          </form>
          {tasks.length !== 0 && (
            <div>
              <ul className="mt-7.5! max-w-full bg-base-100 rounded-t-md">
                {filteredTasks.map((item) => {
                  return (
                    <li
                      key={item.id}
                      className="h-12.5 pr-5! flex items-center border-b border-[#cacde8]"
                    >
                      <input
                        onChange={() => completedTask(item.id)}
                        className="mx-4.5! checkbox"
                        type="checkbox"
                        checked={item.completed}
                      />
                      <p
                        className={`w-full text-[#4d5670] font-medium ${
                          item.completed ? "line-through opacity-50" : ""
                        }`}
                      >
                        {item.text}
                      </p>
                      {!item.completed && (
                        <X
                          className="cursor-pointer"
                          onClick={() => deleteTasks(item.id)}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="h-17.5 px-5! bg-base-100 flex items-center text-[#777a92] justify-between">
                <p>{tasks.filter((t) => !t.completed).length} items left</p>
                <div className="flex justify-between w-47.5">
                  <button
                    onClick={() => setFilter("all")}
                    className={`${filter === "all" ? "text-blue-500" : "text-[#5d5e7b]"} font-semibold cursor-pointer`}
                  >
                    All
                  </button>
                  <p
                    onClick={() => setFilter("active")}
                    className={`${filter === "active" ? "text-blue-500" : "text-[#5d5e7b]"} font-semibold cursor-pointer`}
                  >
                    Active
                  </p>
                  <button
                    onClick={() => setFilter("completed")}
                    className={`${filter === "completed" ? "text-blue-500" : "text-[#5d5e7b]"} font-semibold cursor-pointer`}
                  >
                    Completed
                  </button>
                </div>
                <p
                  onClick={() => setTasks(tasks.filter((t) => !t.completed))}
                  className="text-[#777a92] cursor-pointer"
                >
                  Clear Completed
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

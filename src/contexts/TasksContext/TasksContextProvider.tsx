import { useEffect, useState, type ReactNode } from "react";
import { TasksContext } from "./TasksContext";

export function TasksContextProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const localTasks = localStorage.getItem("tasks");
    if (localTasks) return JSON.parse(localTasks);
    return [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const onCreateTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  const onEditTaskTitle = (taskId: string, title: string) => {
    setTasks((prev) => {
      const prevCopy = [...prev];
      const taskIndex = prevCopy.findIndex((task) => task.id === taskId);
      const taskCopy = { ...prevCopy[taskIndex], title };
      prevCopy[taskIndex] = taskCopy;
      return prevCopy;
    });
  };

  const onCompleteTask = (taskId: string) => {
    setTasks((prev) => {
      const prevCopy = [...prev];
      const taskIndex = prevCopy.findIndex((task) => task.id === taskId);
      const taskCopy = { ...prevCopy[taskIndex] };
      taskCopy.status = "completed";
      prevCopy[taskIndex] = taskCopy;
      return prevCopy;
    });
  };

  const onDeleteTask = (taskId: string) => {
    setTasks((prev) => {
      return prev.filter((task) => task.id !== taskId);
    });
  };

  const contextValue: TasksContextValue = {
    tasks,
    onCreateTask,
    onEditTaskTitle,
    onCompleteTask,
    onDeleteTask,
  };

  return (
    <TasksContext.Provider value={contextValue}>
      {children}
    </TasksContext.Provider>
  );
}

import { useState } from "react";
import { NewTaskForm } from "./components/NewTaskForm";
import { TasksList } from "./components/TasksList";
import { Stack } from "react-bootstrap";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddNewTask = (task: Task) => {
    setTasks([...tasks, task]);
  };

  return (
    <Stack gap={5}>
      <NewTaskForm onAddNewTask={handleAddNewTask} />
      <TasksList tasks={tasks} />
    </Stack>
  );
}

export default App;

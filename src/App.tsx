import { NewTaskForm } from "./components/NewTaskForm";
import { TasksList } from "./components/TasksList";
import { Stack } from "react-bootstrap";
import { TasksContextProvider } from "./contexts/TasksContext";

function App() {
  return (
    <TasksContextProvider>
      <Stack direction="horizontal" className="root">
        <Stack gap={5} className="main">
          <NewTaskForm />
          <TasksList />
        </Stack>
      </Stack>
    </TasksContextProvider>
  );
}

export default App;

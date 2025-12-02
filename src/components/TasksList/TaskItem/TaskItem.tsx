import { Button, Stack } from "react-bootstrap";
import { useTasks } from "../../../contexts/TasksContext";

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  const { onCompleteTask, onDeleteTask, onEditTaskTitle } = useTasks();

  return (
    <Stack direction="horizontal" gap={3}>
      <div
        style={{
          textDecoration: task.status === "completed" ? "line-through" : "none",
        }}
        className="me-auto"
      >
        {task.title}
      </div>

      {task.status === "pending" && (
        <>
          <Button variant="success" onClick={() => onCompleteTask(task.id)}>
            Done
          </Button>
          <Button className="secondary">Edit</Button>
        </>
      )}

      <Button variant="danger" onClick={() => onDeleteTask(task.id)}>
        Delete
      </Button>
    </Stack>
  );
}

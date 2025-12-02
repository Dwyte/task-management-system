import { Button, Stack, Form } from "react-bootstrap";
import { useTasks } from "../../../contexts/TasksContext";
import { useState, type FormEvent } from "react";

interface Props {
  task: Task;
}

type DefaultStateProps = Props & { onEdit: () => void };
type EditingStateProps = Props & { onEditingComplete: () => void };

function TaskItemDefaultState({ task, onEdit }: DefaultStateProps) {
  const { onCompleteTask, onDeleteTask } = useTasks();

  return (
    <Stack direction="horizontal" gap={2}>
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
          <Button className="secondary" onClick={onEdit}>
            Edit
          </Button>
        </>
      )}

      <Button variant="danger" onClick={() => onDeleteTask(task.id)}>
        Delete
      </Button>
    </Stack>
  );
}

function TaskItemEditingState({ task, onEditingComplete }: EditingStateProps) {
  const [newTitle, setNewTitle] = useState(task.title);
  const { onEditTaskTitle } = useTasks();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onEditTaskTitle(task.id, newTitle);
    onEditingComplete();
  }

  function handleReset() {
    onEditingComplete();
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Stack direction="horizontal" gap={2}>
        <Form.Control
          className="me-auto"
          placeholder="Add your item here..."
          onChange={(e) => setNewTitle(e.target.value)}
          value={newTitle}
        />
        <Button type="submit" variant="primary">
          Submit
        </Button>
        <div className="vr" />
        <Button variant="outline-danger" onClick={handleReset}>
          Cancel
        </Button>
      </Stack>
    </Form>
  );
}

export function TaskItem({ task }: Props) {
  const [currentState, setCurrentState] = useState<"default" | "editing">(
    "default"
  );

  return currentState === "default" ? (
    <TaskItemDefaultState
      task={task}
      onEdit={() => setCurrentState("editing")}
    />
  ) : (
    <TaskItemEditingState
      task={task}
      onEditingComplete={() => setCurrentState("default")}
    />
  );
}

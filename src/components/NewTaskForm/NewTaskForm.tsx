import { useState, type FormEvent } from "react";
import { Card, Form, Button } from "react-bootstrap";

interface Props {
  onAddNewTask: (task: Task) => void;
}

export function NewTaskForm({ onAddNewTask }: Props) {
  const [newTask, setNewTask] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (newTask.trim() !== "") {
      onAddNewTask({
        id: window.crypto.randomUUID(),
        title: newTask,
        status: "pending",
        timestamp: Date.now(),
      });

      setNewTask("");
    }
  };

  return (
    <Card>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Create New Task</Form.Label>
            <Form.Control
              type="text"
              className="mb-3"
              placeholder="Type new task..."
              onChange={(e) => setNewTask(e.target.value)}
              value={newTask}
            />
          </Form.Group>

          <div className="d-grid">
            <Button variant="primary" type="submit">
              Add Task
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

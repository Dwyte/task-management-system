import { Card, ListGroup, Stack, Form, Button } from "react-bootstrap";
import { TaskItem } from "./TaskItem";
import { useTasks } from "../../contexts/TasksContext";
import { useState } from "react";

export function TasksList() {
  const [searchQuery, setSearchQuery] = useState("");
  const { tasks } = useTasks();

  const searchedTasks = searchQuery
    ? tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : tasks;

  const pendingTasks = searchedTasks.filter(
    (task) => task.status === "pending"
  );

  const completedTasks = searchedTasks.filter(
    (task) => task.status === "completed"
  );

  return (
    <Stack gap={3}>
      <Card className="search">
        <Card.Body>
          <Stack direction="horizontal" gap={3}>
            <span style={{ fontSize: "1.5rem" }}>🔍</span>
            <Form.Control
              placeholder="Search tasks..."
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
            />
            {searchQuery && (
              <Button
                variant="outline-danger"
                onClick={() => setSearchQuery("")}
              >
                Clear
              </Button>
            )}
          </Stack>
        </Card.Body>
      </Card>

      {searchQuery && <h2>Showing results for "{searchQuery}"...</h2>}

      <Card>
        <Card.Header>Pending Tasks</Card.Header>
        <ListGroup variant="flush">
          {pendingTasks.length === 0 && (
            <ListGroup.Item>
              Hooray! You have no pending tasks. 🎉
            </ListGroup.Item>
          )}

          {pendingTasks.map((task) => (
            <ListGroup.Item key={task.id}>
              <TaskItem task={task} />
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card>

      <Card>
        <Card.Header>Completed Tasks</Card.Header>
        <ListGroup variant="flush">
          {completedTasks.length === 0 && (
            <ListGroup.Item>
              Nothing here yet. Let's get to work! 💪
            </ListGroup.Item>
          )}

          {completedTasks.map((task) => (
            <ListGroup.Item key={task.id}>
              <TaskItem task={task} />
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card>
    </Stack>
  );
}

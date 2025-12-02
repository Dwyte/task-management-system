import { Card, ListGroup, Stack } from "react-bootstrap";
import { TaskItem } from "./TaskItem";
import { useTasks } from "../../contexts/TasksContext";

export function TasksList() {
  const { tasks } = useTasks();

  const pendingTasks = tasks.filter((task) => task.status === "pending");
  const completedTasks = tasks.filter((task) => task.status === "completed");

  return (
    <Stack gap={3}>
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

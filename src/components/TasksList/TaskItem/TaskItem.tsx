import { Button, Stack } from "react-bootstrap";

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  return (
    <Stack direction="horizontal" gap={3}>
      <div className="me-auto">{task.title}</div>
      <Button variant="success">Done</Button>
      <Button className="secondary">Edit</Button>
      <Button variant="danger">Delete</Button>
    </Stack>
  );
}

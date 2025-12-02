interface Task {
  id: string;
  title: string;
  status: "pending" | "completed";
  timestamp: number;
}

interface TasksContextValue {
  tasks: Task[];
  onCreateTask: (task: Task) => void;
  onEditTaskTitle: (taskId: Task["id"], newTaskTitle: Task["title"]) => void;
  onCompleteTask: (taskId: Task["id"]) => void;
  onDeleteTask: (taskId: Task["id"]) => void;
}

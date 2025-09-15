import { KanbanBoard } from '../KanbanBoard'
import { type Task } from '../TaskCard'

export default function KanbanBoardExample() {
  // Mock data for demonstration
  const mockTasks: Task[] = [
    {
      id: "1",
      title: "Design landing page",
      description: "Create wireframes and mockups for the new landing page",
      status: "todo",
      priority: "high",
      assignee: { name: "Alice Smith", initials: "AS" },
      dueDate: "Dec 28",
      comments: 2,
      tags: ["Design", "Frontend"]
    },
    {
      id: "2", 
      title: "Implement authentication",
      description: "Set up login and registration with JWT tokens",
      status: "in-progress",
      priority: "urgent",
      assignee: { name: "Bob Johnson", initials: "BJ" },
      dueDate: "Dec 24",
      comments: 5,
      attachments: 1,
      tags: ["Backend", "Security"]
    },
    {
      id: "3",
      title: "Write unit tests",
      description: "Add comprehensive test coverage for user service",
      status: "review",
      priority: "medium",
      assignee: { name: "Carol Davis", initials: "CD" },
      dueDate: "Dec 30",
      comments: 1,
      tags: ["Testing"]
    },
    {
      id: "4",
      title: "Deploy to production",
      description: "Set up CI/CD pipeline and deploy the application",
      status: "done",
      priority: "high",
      assignee: { name: "Dave Wilson", initials: "DW" },
      dueDate: "Dec 22",
      tags: ["DevOps"]
    }
  ]

  const columns = [
    {
      id: "todo",
      title: "To Do",
      status: "todo" as const,
      color: "bg-gray-500",
      tasks: mockTasks.filter(task => task.status === "todo")
    },
    {
      id: "in-progress",
      title: "In Progress", 
      status: "in-progress" as const,
      color: "bg-blue-500",
      tasks: mockTasks.filter(task => task.status === "in-progress")
    },
    {
      id: "review",
      title: "Review",
      status: "review" as const,
      color: "bg-purple-500", 
      tasks: mockTasks.filter(task => task.status === "review")
    },
    {
      id: "done",
      title: "Done",
      status: "done" as const,
      color: "bg-green-500",
      tasks: mockTasks.filter(task => task.status === "done")
    }
  ]

  return (
    <div className="h-screen p-6 bg-background">
      <h1 className="text-2xl font-bold mb-6">Project Board</h1>
      <KanbanBoard 
        columns={columns}
        onTaskMove={(taskId, fromColumn, toColumn) => 
          console.log(`Move task ${taskId} from ${fromColumn} to ${toColumn}`)
        }
        onTaskClick={(task) => console.log("Task clicked:", task.title)}
        onCreateTask={(columnId) => console.log("Create task in column:", columnId)}
      />
    </div>
  )
}
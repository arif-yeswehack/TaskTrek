import { TaskCard } from '../TaskCard'

export default function TaskCardExample() {
  const mockTask = {
    id: "1",
    title: "Implement user authentication",
    description: "Create login and registration forms with proper validation and security measures",
    status: "in-progress" as const,
    priority: "high" as const,
    assignee: {
      name: "John Doe",
      initials: "JD"
    },
    dueDate: "Dec 25",
    comments: 3,
    attachments: 2,
    tags: ["Frontend", "Security"]
  }

  return (
    <div className="w-80 p-4">
      <TaskCard 
        task={mockTask}
        onStatusChange={(taskId, newStatus) => console.log(`Task ${taskId} status changed to ${newStatus}`)}
        onClick={(task) => console.log(`Clicked task:`, task.title)}
      />
    </div>
  )
}
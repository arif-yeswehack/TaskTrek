import { useState } from 'react'
import { TaskDetailModal } from '../TaskDetailModal'
import { Button } from '@/components/ui/button'
import { type Task } from '../TaskCard'

export default function TaskDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false)
  
  const mockTask: Task = {
    id: "1",
    title: "Implement user authentication system",
    description: "Create a comprehensive authentication system with login, registration, password reset, and email verification. Include proper validation, error handling, and security measures like JWT tokens and password hashing.",
    status: "in-progress",
    priority: "high",
    assignee: {
      name: "John Doe",
      initials: "JD"
    },
    dueDate: "Dec 28, 2024",
    comments: 3,
    attachments: 2,
    tags: ["Backend", "Security", "Authentication"]
  }

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Task Detail Modal
      </Button>
      
      <TaskDetailModal 
        task={mockTask}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSave={(task) => console.log("Task saved:", task)}
      />
    </div>
  )
}
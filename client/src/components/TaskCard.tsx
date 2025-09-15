import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar, MessageSquare, Paperclip } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Task {
  id: string
  title: string
  description?: string
  status: "todo" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high" | "urgent"
  assignee?: {
    name: string
    avatar?: string
    initials: string
  }
  dueDate?: string
  comments?: number
  attachments?: number
  tags?: string[]
}

interface TaskCardProps {
  task: Task
  onStatusChange?: (taskId: string, newStatus: Task["status"]) => void
  onClick?: (task: Task) => void
  isDragging?: boolean
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  urgent: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
}

const statusColors = {
  "todo": "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  "review": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  "done": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
}

export function TaskCard({ task, onStatusChange, onClick, isDragging = false }: TaskCardProps) {
  const handleClick = () => {
    onClick?.(task)
    console.log("Task clicked:", task.title)
  }

  const handleStatusChange = (e: React.MouseEvent, newStatus: Task["status"]) => {
    e.stopPropagation()
    onStatusChange?.(task.id, newStatus)
    console.log(`Status changed to ${newStatus} for task:`, task.title)
  }

  return (
    <Card 
      className={cn(
        "cursor-pointer hover-elevate transition-all duration-200",
        isDragging && "opacity-50 scale-95"
      )}
      onClick={handleClick}
      data-testid={`card-task-${task.id}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-sm leading-none" data-testid={`text-task-title-${task.id}`}>
            {task.title}
          </h3>
          <Badge 
            variant="secondary" 
            className={cn("text-xs", priorityColors[task.priority])}
            data-testid={`badge-priority-${task.id}`}
          >
            {task.priority}
          </Badge>
        </div>
        {task.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {task.description}
          </p>
        )}
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags?.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {task.assignee && (
              <Avatar className="h-6 w-6">
                <AvatarImage src={task.assignee.avatar} />
                <AvatarFallback className="text-xs">
                  {task.assignee.initials}
                </AvatarFallback>
              </Avatar>
            )}
            
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {task.dueDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{task.dueDate}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            {task.comments && task.comments > 0 && (
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                <span>{task.comments}</span>
              </div>
            )}
            {task.attachments && task.attachments > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="h-3 w-3" />
                <span>{task.attachments}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex gap-1 mt-3">
          {(["todo", "in-progress", "review", "done"] as const).map((status) => (
            <Button
              key={status}
              variant="ghost"
              size="sm"
              className={cn(
                "h-6 px-2 text-xs",
                task.status === status && statusColors[status]
              )}
              onClick={(e) => handleStatusChange(e, status)}
              data-testid={`button-status-${status}-${task.id}`}
            >
              {status.replace("-", " ")}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
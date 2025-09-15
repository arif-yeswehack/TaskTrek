import { useState } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, MoreHorizontal } from "lucide-react"
import { TaskCard, type Task } from "./TaskCard"
import { cn } from "@/lib/utils"

interface KanbanColumn {
  id: string
  title: string
  status: Task["status"]
  color: string
  tasks: Task[]
}

interface KanbanBoardProps {
  columns: KanbanColumn[]
  onTaskMove?: (taskId: string, fromColumn: string, toColumn: string) => void
  onTaskClick?: (task: Task) => void
  onCreateTask?: (columnId: string) => void
}

export function KanbanBoard({ columns, onTaskMove, onTaskClick, onCreateTask }: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = useState<string | null>(null)
  const [draggedOver, setDraggedOver] = useState<string | null>(null)

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId)
    console.log("Drag started for task:", taskId)
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDraggedOver(null)
    console.log("Drag ended")
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDraggedOver(columnId)
  }

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    if (draggedTask) {
      // Find the source column
      const sourceColumn = columns.find(col => 
        col.tasks.some(task => task.id === draggedTask)
      )
      
      if (sourceColumn && sourceColumn.id !== columnId) {
        onTaskMove?.(draggedTask, sourceColumn.id, columnId)
        console.log(`Task ${draggedTask} moved from ${sourceColumn.id} to ${columnId}`)
      }
    }
    setDraggedTask(null)
    setDraggedOver(null)
  }

  const handleStatusChange = (taskId: string, newStatus: Task["status"]) => {
    const sourceColumn = columns.find(col => 
      col.tasks.some(task => task.id === taskId)
    )
    const targetColumn = columns.find(col => col.status === newStatus)
    
    if (sourceColumn && targetColumn && sourceColumn.id !== targetColumn.id) {
      onTaskMove?.(taskId, sourceColumn.id, targetColumn.id)
    }
  }

  return (
    <div className="flex gap-6 h-full overflow-x-auto pb-6" data-testid="kanban-board">
      {columns.map((column) => (
        <div 
          key={column.id} 
          className="flex-shrink-0 w-80"
          onDragOver={(e) => handleDragOver(e, column.id)}
          onDrop={(e) => handleDrop(e, column.id)}
          data-testid={`column-${column.id}`}
        >
          <Card className={cn(
            "h-full",
            draggedOver === column.id && "ring-2 ring-primary ring-opacity-50"
          )}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${column.color}`} />
                  <h3 className="font-semibold text-sm" data-testid={`text-column-title-${column.id}`}>
                    {column.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {column.tasks.length}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6"
                    onClick={() => onCreateTask?.(column.id)}
                    data-testid={`button-add-task-${column.id}`}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6"
                    onClick={() => console.log(`Column options for ${column.title}`)}
                    data-testid={`button-column-options-${column.id}`}
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 space-y-3 overflow-y-auto max-h-[calc(100vh-12rem)]">
              {column.tasks.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(task.id)}
                  onDragEnd={handleDragEnd}
                  className="cursor-move"
                >
                  <TaskCard 
                    task={task}
                    onStatusChange={handleStatusChange}
                    onClick={onTaskClick}
                    isDragging={draggedTask === task.id}
                  />
                </div>
              ))}
              
              {column.tasks.length === 0 && (
                <div 
                  className="text-center py-8 text-muted-foreground border-2 border-dashed border-muted rounded-lg"
                  data-testid={`empty-column-${column.id}`}
                >
                  <p className="text-sm">No tasks yet</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="mt-2"
                    onClick={() => onCreateTask?.(column.id)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add task
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
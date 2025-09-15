import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MessageSquare, Paperclip, User, Flag, Clock } from "lucide-react"
import { type Task } from "./TaskCard"

interface TaskDetailModalProps {
  task: Task | null
  isOpen: boolean
  onClose: () => void
  onSave?: (task: Task) => void
}

export function TaskDetailModal({ task, isOpen, onClose, onSave }: TaskDetailModalProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [newComment, setNewComment] = useState("")

  // Mock comments data
  const mockComments = [
    {
      id: "1",
      author: "John Doe",
      avatar: "",
      initials: "JD",
      content: "Started working on this task. Will need to coordinate with design team.",
      timestamp: "2 hours ago"
    },
    {
      id: "2", 
      author: "Alice Smith",
      avatar: "",
      initials: "AS",
      content: "Added the wireframes to the attachments. Let me know if you need any changes.",
      timestamp: "1 hour ago"
    }
  ]

  const handleEdit = () => {
    if (task) {
      setEditingTask({ ...task })
      console.log("Edit mode activated for task:", task.title)
    }
  }

  const handleSave = () => {
    if (editingTask) {
      onSave?.(editingTask)
      setEditingTask(null)
      console.log("Task saved:", editingTask.title)
    }
  }

  const handleCancel = () => {
    setEditingTask(null)
    console.log("Edit cancelled")
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      console.log("New comment added:", newComment)
      setNewComment("")
    }
  }

  const currentTask = editingTask || task

  if (!currentTask) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-task-detail">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {editingTask ? (
              <Input 
                value={editingTask.title}
                onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                className="text-lg font-semibold border-none p-0 focus-visible:ring-0"
                data-testid="input-task-title"
              />
            ) : (
              <span data-testid="text-task-title">{currentTask.title}</span>
            )}
            <div className="flex items-center gap-2">
              {editingTask ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleCancel} data-testid="button-cancel-edit">
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave} data-testid="button-save-task">
                    Save
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" onClick={handleEdit} data-testid="button-edit-task">
                  Edit
                </Button>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Description */}
            <div>
              <Label className="text-sm font-medium">Description</Label>
              {editingTask ? (
                <Textarea 
                  value={editingTask.description || ""}
                  onChange={(e) => setEditingTask({...editingTask, description: e.target.value})}
                  placeholder="Add a description..."
                  className="mt-1"
                  rows={4}
                  data-testid="textarea-task-description"
                />
              ) : (
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-task-description">
                  {currentTask.description || "No description provided"}
                </p>
              )}
            </div>

            {/* Comments */}
            <div>
              <Label className="text-sm font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Comments ({mockComments.length})
              </Label>
              <div className="mt-3 space-y-4">
                {mockComments.map((comment) => (
                  <div key={comment.id} className="flex gap-3" data-testid={`comment-${comment.id}`}>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.avatar} />
                      <AvatarFallback className="text-xs">{comment.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{comment.author}</span>
                        <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  </div>
                ))}
                
                {/* Add new comment */}
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">YU</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <Textarea 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      rows={2}
                      data-testid="textarea-new-comment"
                    />
                    <Button 
                      size="sm" 
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      data-testid="button-add-comment"
                    >
                      Comment
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div>
              <Label className="text-sm font-medium">Status</Label>
              {editingTask ? (
                <Select 
                  value={editingTask.status}
                  onValueChange={(value: Task["status"]) => setEditingTask({...editingTask, status: value})}
                >
                  <SelectTrigger className="mt-1" data-testid="select-task-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">To Do</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge className="mt-1" data-testid="badge-task-status">
                  {currentTask.status.replace("-", " ")}
                </Badge>
              )}
            </div>

            {/* Priority */}
            <div>
              <Label className="text-sm font-medium flex items-center gap-2">
                <Flag className="h-4 w-4" />
                Priority
              </Label>
              {editingTask ? (
                <Select 
                  value={editingTask.priority}
                  onValueChange={(value: Task["priority"]) => setEditingTask({...editingTask, priority: value})}
                >
                  <SelectTrigger className="mt-1" data-testid="select-task-priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge 
                  variant="secondary" 
                  className="mt-1"
                  data-testid="badge-task-priority"
                >
                  {currentTask.priority}
                </Badge>
              )}
            </div>

            {/* Assignee */}
            <div>
              <Label className="text-sm font-medium flex items-center gap-2">
                <User className="h-4 w-4" />
                Assignee
              </Label>
              <div className="mt-1">
                {currentTask.assignee ? (
                  <div className="flex items-center gap-2" data-testid="assignee-info">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={currentTask.assignee.avatar} />
                      <AvatarFallback className="text-xs">
                        {currentTask.assignee.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{currentTask.assignee.name}</span>
                  </div>
                ) : (
                  <Button variant="outline" size="sm" data-testid="button-assign-user">
                    Assign
                  </Button>
                )}
              </div>
            </div>

            {/* Due Date */}
            <div>
              <Label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Due Date
              </Label>
              <div className="mt-1">
                {currentTask.dueDate ? (
                  <span className="text-sm" data-testid="text-due-date">{currentTask.dueDate}</span>
                ) : (
                  <Button variant="outline" size="sm" data-testid="button-set-due-date">
                    Set due date
                  </Button>
                )}
              </div>
            </div>

            {/* Attachments */}
            <div>
              <Label className="text-sm font-medium flex items-center gap-2">
                <Paperclip className="h-4 w-4" />
                Attachments
              </Label>
              <div className="mt-1">
                {currentTask.attachments && currentTask.attachments > 0 ? (
                  <span className="text-sm text-muted-foreground">
                    {currentTask.attachments} file{currentTask.attachments > 1 ? 's' : ''}
                  </span>
                ) : (
                  <Button variant="outline" size="sm" data-testid="button-add-attachment">
                    Add file
                  </Button>
                )}
              </div>
            </div>

            {/* Tags */}
            <div>
              <Label className="text-sm font-medium">Tags</Label>
              <div className="mt-1 flex flex-wrap gap-1">
                {currentTask.tags?.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                <Button variant="outline" size="sm" className="h-6 text-xs" data-testid="button-add-tag">
                  + Add tag
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
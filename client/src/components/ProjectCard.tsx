import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Calendar, Users, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Project {
  id: string
  name: string
  description?: string
  color: string
  progress: number
  totalTasks: number
  completedTasks: number
  members: Array<{
    name: string
    avatar?: string
    initials: string
  }>
  dueDate?: string
  status: "active" | "completed" | "on-hold" | "planning"
}

interface ProjectCardProps {
  project: Project
  onClick?: (project: Project) => void
  onOptionsClick?: (project: Project) => void
}

const statusColors = {
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  completed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300", 
  "on-hold": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  planning: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
}

export function ProjectCard({ project, onClick, onOptionsClick }: ProjectCardProps) {
  const handleClick = () => {
    onClick?.(project)
    console.log("Project clicked:", project.name)
  }

  const handleOptionsClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onOptionsClick?.(project)
    console.log("Project options clicked:", project.name)
  }

  return (
    <Card 
      className="cursor-pointer hover-elevate transition-all duration-200"
      onClick={handleClick}
      data-testid={`card-project-${project.id}`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${project.color}`} />
            <div>
              <h3 className="font-semibold text-base" data-testid={`text-project-name-${project.id}`}>
                {project.name}
              </h3>
              {project.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {project.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant="secondary" 
              className={cn("text-xs", statusColors[project.status])}
              data-testid={`badge-project-status-${project.id}`}
            >
              {project.status.replace("-", " ")}
            </Badge>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={handleOptionsClick}
              data-testid={`button-project-options-${project.id}`}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium" data-testid={`text-progress-${project.id}`}>
              {project.completedTasks}/{project.totalTasks} tasks
            </span>
          </div>
          <Progress 
            value={project.progress} 
            className="h-2"
            data-testid={`progress-bar-${project.id}`}
          />
          <div className="text-xs text-muted-foreground mt-1">
            {project.progress}% complete
          </div>
        </div>
        
        {/* Members and Due Date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div className="flex -space-x-1">
              {project.members.slice(0, 3).map((member, index) => (
                <Avatar key={index} className="h-6 w-6 border-2 border-background">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback className="text-xs">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
              {project.members.length > 3 && (
                <div className="h-6 w-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">
                    +{project.members.length - 3}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          {project.dueDate && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span data-testid={`text-due-date-${project.id}`}>{project.dueDate}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
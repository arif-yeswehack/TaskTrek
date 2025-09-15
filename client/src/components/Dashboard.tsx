import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Users, 
  Plus,
  ArrowRight
} from "lucide-react"
import { ProjectCard, type Project } from "./ProjectCard"
import { TaskCard, type Task } from "./TaskCard"

interface DashboardProps {
  onCreateProject?: () => void
  onCreateTask?: () => void
  onViewAllProjects?: () => void
  onViewAllTasks?: () => void
}

export function Dashboard({ 
  onCreateProject, 
  onCreateTask, 
  onViewAllProjects, 
  onViewAllTasks 
}: DashboardProps) {
  // Mock data - will be replaced with real data later
  const recentProjects: Project[] = [
    {
      id: "1",
      name: "Website Redesign",
      description: "Modernize company website",
      color: "bg-blue-500",
      progress: 75,
      totalTasks: 20,
      completedTasks: 15,
      members: [
        { name: "Alice", initials: "AS" },
        { name: "Bob", initials: "BJ" }
      ],
      dueDate: "Jan 15",
      status: "active"
    },
    {
      id: "2", 
      name: "Mobile App",
      description: "iOS and Android app development",
      color: "bg-green-500",
      progress: 45,
      totalTasks: 32,
      completedTasks: 14,
      members: [
        { name: "Carol", initials: "CD" },
        { name: "Dave", initials: "DW" }
      ],
      dueDate: "Feb 28",
      status: "active"
    }
  ]

  const recentTasks: Task[] = [
    {
      id: "1",
      title: "Review design mockups",
      status: "todo",
      priority: "high",
      assignee: { name: "You", initials: "YU" },
      dueDate: "Today",
      comments: 2
    },
    {
      id: "2",
      title: "Update user documentation", 
      status: "in-progress",
      priority: "medium",
      assignee: { name: "Alice Smith", initials: "AS" },
      dueDate: "Tomorrow",
      comments: 1
    },
    {
      id: "3",
      title: "Test payment integration",
      status: "review", 
      priority: "urgent",
      assignee: { name: "Bob Johnson", initials: "BJ" },
      dueDate: "Dec 24",
      attachments: 1
    }
  ]

  const stats = {
    totalTasks: 156,
    completedTasks: 89,
    inProgressTasks: 34,
    overdueTasks: 8,
    totalProjects: 12,
    activeProjects: 8
  }

  return (
    <div className="space-y-6" data-testid="dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-dashboard-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your projects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            onClick={onCreateTask}
            data-testid="button-create-task"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </Button>
          <Button 
            onClick={onCreateProject}
            data-testid="button-create-project"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-total-tasks">
              {stats.totalTasks}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.completedTasks} completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-in-progress">
              {stats.inProgressTasks}
            </div>
            <p className="text-xs text-muted-foreground">
              Active tasks
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projects</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-projects">
              {stats.totalProjects}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.activeProjects} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="stat-overdue">
              {stats.overdueTasks}
            </div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Recent Projects</CardTitle>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onViewAllProjects}
                data-testid="button-view-all-projects"
              >
                View all
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project}
                onClick={(project) => console.log("Project clicked:", project.name)}
                onOptionsClick={(project) => console.log("Project options:", project.name)}
              />
            ))}
          </CardContent>
        </Card>

        {/* My Tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Tasks</CardTitle>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onViewAllTasks}
                data-testid="button-view-all-tasks"
              >
                View all
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task}
                onStatusChange={(taskId, newStatus) => 
                  console.log(`Task ${taskId} status changed to ${newStatus}`)
                }
                onClick={(task) => console.log("Task clicked:", task.title)}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-auto p-4 justify-start"
              onClick={onCreateProject}
              data-testid="button-quick-create-project"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Plus className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Create Project</div>
                  <div className="text-sm text-muted-foreground">
                    Start a new project
                  </div>
                </div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-4 justify-start"
              onClick={() => console.log("View calendar")}
              data-testid="button-quick-calendar"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-500" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Calendar</div>
                  <div className="text-sm text-muted-foreground">
                    View schedule
                  </div>
                </div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto p-4 justify-start"
              onClick={() => console.log("View team")}
              data-testid="button-quick-team"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Users className="h-5 w-5 text-green-500" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Team</div>
                  <div className="text-sm text-muted-foreground">
                    Manage members
                  </div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
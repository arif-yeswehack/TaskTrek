import { useState } from "react"
import { Switch, Route } from "wouter"
import { queryClient } from "./lib/queryClient"
import { QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeProvider } from "./components/ThemeProvider"
import { ThemeToggle } from "./components/ThemeToggle"
import { AppSidebar } from "./components/AppSidebar"
import { Dashboard } from "./components/Dashboard"
import { KanbanBoard } from "./components/KanbanBoard"
import { TaskDetailModal } from "./components/TaskDetailModal"
import { TaskCard, type Task } from "./components/TaskCard"
import NotFound from "@/pages/not-found"

// Mock data for the application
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

function Router() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false)

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setIsTaskModalOpen(true)
  }

  const handleTaskSave = (task: Task) => {
    console.log("Task saved:", task)
    setIsTaskModalOpen(false)
  }

  const kanbanColumns = [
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
    <>
      <Switch>
        <Route path="/" component={() => (
          <Dashboard 
            onCreateProject={() => console.log("Create new project")}
            onCreateTask={() => console.log("Create new task")}
            onViewAllProjects={() => console.log("View all projects")}
            onViewAllTasks={() => console.log("View all tasks")}
          />
        )} />
        <Route path="/tasks" component={() => (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">My Tasks</h1>
            </div>
            <div className="grid gap-4">
              {mockTasks.map((task) => (
                <div key={task.id}>
                  <TaskCard 
                    task={task}
                    onStatusChange={(taskId, newStatus) => 
                      console.log(`Task ${taskId} status changed to ${newStatus}`)
                    }
                    onClick={handleTaskClick}
                  />
                </div>
              ))}
            </div>
          </div>
        )} />
        <Route path="/projects" component={() => (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Projects</h1>
            </div>
            <KanbanBoard 
              columns={kanbanColumns}
              onTaskMove={(taskId, fromColumn, toColumn) => 
                console.log(`Move task ${taskId} from ${fromColumn} to ${toColumn}`)
              }
              onTaskClick={handleTaskClick}
              onCreateTask={(columnId) => console.log("Create task in column:", columnId)}
            />
          </div>
        )} />
        <Route path="/team" component={() => (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Team</h1>
            <p className="text-muted-foreground">Team management functionality coming soon...</p>
          </div>
        )} />
        <Route path="/calendar" component={() => (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Calendar</h1>
            <p className="text-muted-foreground">Calendar view coming soon...</p>
          </div>
        )} />
        <Route path="/reports" component={() => (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Reports</h1>
            <p className="text-muted-foreground">Analytics and reporting coming soon...</p>
          </div>
        )} />
        <Route path="/search" component={() => (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Search</h1>
            <p className="text-muted-foreground">Global search functionality coming soon...</p>
          </div>
        )} />
        <Route component={NotFound} />
      </Switch>

      <TaskDetailModal 
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleTaskSave}
      />
    </>
  )
}

export default function App() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <header className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <ThemeToggle />
                </header>
                <main className="flex-1 overflow-auto p-6">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
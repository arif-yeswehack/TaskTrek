import { Dashboard } from '../Dashboard'
import { ThemeProvider } from '../ThemeProvider'

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background p-6">
        <Dashboard 
          onCreateProject={() => console.log("Create new project")}
          onCreateTask={() => console.log("Create new task")}
          onViewAllProjects={() => console.log("View all projects")}
          onViewAllTasks={() => console.log("View all tasks")}
        />
      </div>
    </ThemeProvider>
  )
}
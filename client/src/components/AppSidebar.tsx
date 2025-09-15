import { Calendar, Home, Inbox, Search, Settings, Users, FolderKanban, BarChart3, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"

// Mock data - will be replaced with real data later
const workspaces = [
  { id: "1", name: "Marketing Team", color: "bg-blue-500" },
  { id: "2", name: "Development", color: "bg-green-500" },
  { id: "3", name: "Design", color: "bg-purple-500" },
]

const projects = [
  { id: "1", name: "Website Redesign", tasks: 12, color: "bg-orange-500" },
  { id: "2", name: "Mobile App", tasks: 8, color: "bg-blue-500" },
  { id: "3", name: "Marketing Campaign", tasks: 15, color: "bg-pink-500" },
]

const mainItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "My Tasks", url: "/tasks", icon: Inbox },
  { title: "Projects", url: "/projects", icon: FolderKanban },
  { title: "Team", url: "/team", icon: Users },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Search", url: "/search", icon: Search },
]

interface AppSidebarProps {
  currentPath?: string
}

export function AppSidebar({ currentPath = "/" }: AppSidebarProps) {
  const handleNavigation = (url: string, title: string) => {
    console.log(`Navigation to ${url} - ${title}`)
  }

  const handleProjectClick = (projectId: string, projectName: string) => {
    console.log(`Project clicked: ${projectName} (${projectId})`)
  }

  const handleWorkspaceSwitch = (workspaceId: string, workspaceName: string) => {
    console.log(`Workspace switched to: ${workspaceName} (${workspaceId})`)
  }

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CU</span>
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-sm" data-testid="text-workspace-name">
                Marketing Team
              </h2>
              <p className="text-xs text-muted-foreground">Free Plan</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6"
            onClick={() => handleWorkspaceSwitch("switch", "workspace")}
            data-testid="button-workspace-switch"
          >
            <Search className="h-3 w-3" />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={currentPath === item.url}
                    data-testid={`link-nav-${item.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <button onClick={() => handleNavigation(item.url, item.title)}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center justify-between">
            <span>Projects</span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-4 w-4"
              onClick={() => console.log("Create new project")}
              data-testid="button-create-project"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((project) => (
                <SidebarMenuItem key={project.id}>
                  <SidebarMenuButton 
                    asChild
                    data-testid={`link-project-${project.id}`}
                  >
                    <button 
                      onClick={() => handleProjectClick(project.id, project.name)}
                      className="flex items-center justify-between w-full"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${project.color}`} />
                        <span className="text-sm">{project.name}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {project.tasks}
                      </Badge>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspaces.map((workspace) => (
                <SidebarMenuItem key={workspace.id}>
                  <SidebarMenuButton 
                    asChild
                    data-testid={`link-workspace-${workspace.id}`}
                  >
                    <button 
                      onClick={() => handleWorkspaceSwitch(workspace.id, workspace.name)}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-3 h-3 rounded-full ${workspace.color}`} />
                      <span className="text-sm">{workspace.name}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <button 
                onClick={() => console.log("Settings clicked")}
                data-testid="button-settings"
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <button 
                onClick={() => console.log("Profile clicked")}
                className="flex items-center gap-2"
                data-testid="button-profile"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-medium">John Doe</span>
                  <span className="text-xs text-muted-foreground">john@company.com</span>
                </div>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
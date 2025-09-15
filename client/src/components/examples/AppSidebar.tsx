import { AppSidebar } from '../AppSidebar'
import { SidebarProvider } from "@/components/ui/sidebar"

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar currentPath="/" />
        <div className="flex-1 p-6 bg-background">
          <h1 className="text-lg font-semibold">Sidebar Preview</h1>
          <p className="text-muted-foreground">Click on sidebar items to see console logs.</p>
        </div>
      </div>
    </SidebarProvider>
  )
}
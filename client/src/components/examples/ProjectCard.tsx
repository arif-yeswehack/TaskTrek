import { ProjectCard } from '../ProjectCard'

export default function ProjectCardExample() {
  const mockProject = {
    id: "1",
    name: "Website Redesign",
    description: "Complete redesign of the company website with modern UI/UX principles",
    color: "bg-blue-500",
    progress: 65,
    totalTasks: 24,
    completedTasks: 16,
    members: [
      { name: "Alice Smith", initials: "AS" },
      { name: "Bob Johnson", initials: "BJ" },
      { name: "Carol Davis", initials: "CD" },
      { name: "Dave Wilson", initials: "DW" },
      { name: "Eve Brown", initials: "EB" }
    ],
    dueDate: "Jan 15, 2025",
    status: "active" as const
  }

  return (
    <div className="w-96 p-4">
      <ProjectCard 
        project={mockProject}
        onClick={(project) => console.log("Project clicked:", project.name)}
        onOptionsClick={(project) => console.log("Options clicked for:", project.name)}
      />
    </div>
  )
}
import type { Project } from "../types";
import { Stack, Text } from "@/ui-stub";
import { ProjectCard } from "./ProjectCard";

interface ProjectListProps {
  projects: Project[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/**
 * Renders the list of filtered projects.
 * If no projects match, the component shows an empty state message.
 */
export function ProjectList({
  projects,
  selectedId,
  onSelect,
}: ProjectListProps) {
  if (projects.length === 0) {
    return <Text tone="muted">No projects match your search.</Text>;
  }

  return (
    <Stack direction="column" style={{ marginTop: "1.5rem" }} role="list">
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          isSelected={selectedId === p.id}
          onSelect={onSelect}
        />
      ))}
    </Stack>
  );
}

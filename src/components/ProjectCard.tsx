import type { Project } from "../types";
import { Card, Text } from "@/ui-stub";

interface ProjectCardProps {
  project: Project;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

/**
 * A clickable card representing a single project in the list.
 * Supports keyboard activation and highlights the selected project.
 */
export function ProjectCard({
  project,
  isSelected,
  onSelect,
}: ProjectCardProps) {
  return (
    <Card
      tabIndex={0}
      role="button"
      aria-label={`Select project ${project.title}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(project.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project.id);
        }
      }}
      className={`cursor-pointer p-4 border-2 ${
        isSelected ? "border-blue-500 bg-blue-50" : "border-gray-300"
      } hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500`}
    >
      <Text as="h2" tone="title">
        {project.title}
      </Text>
      <Text tone="body" style={{ marginTop: "0.5rem" }}>
        {project.description}
      </Text>
      <Text tone="muted" style={{ marginTop: "0.5rem" }}>
        Status: {project.status} | Owner: {project.owner} | Tags:{" "}
        {project.tags.join(", ")}
      </Text>
    </Card>
  );
}

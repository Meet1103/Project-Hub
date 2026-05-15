import { useEffect, useRef } from "react";
import { Button, Card, Stack, Text } from "@/ui-stub";
import type { Project } from "../types";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

/**
 * Overlay panel showing detail for the selected project.
 * Focus is moved into the panel when it opens for accessibility.
 */
export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, [project.id]);

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-labelledby="project-detail-title"
      className="project-detail-panel"
    >
      <Card className="p-4 h-screen rounded-none">
        <Stack direction="column" style={{ gap: "1rem" }}>
          <div className="flex items-start justify-between gap-4">
            <Text as="h2" id="project-detail-title" tone="title">
              {project.title}
            </Text>
            <Button
              variant="ghost"
              onClick={onClose}
              aria-label="Close project details"
            >
              Close
            </Button>
          </div>
          <div>
            <Text tone="muted">Status: {project.status}</Text>
            <Text tone="muted" style={{ marginTop: "0.5rem" }}>
              Owner: {project.owner}
            </Text>
            <Text tone="muted" style={{ marginTop: "0.5rem" }}>
              Updated:{" "}
              {new Date(project.updatedAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </Text>
          </div>
          <div>
            <Text as="h3" tone="body" className="font-medium">
              Description
            </Text>
            <Text tone="body" style={{ marginTop: "0.5rem" }}>
              {project.description}
            </Text>
          </div>
          <div>
            <Text as="h3" tone="body" className="font-medium">
              Tags
            </Text>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gray-300 px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Stack>
      </Card>
    </aside>
  );
}

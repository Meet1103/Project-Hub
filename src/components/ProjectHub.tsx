import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, useParams } from "react-router-dom";
import projectsData from "../data/projects.json";
import type { Project } from "../types";
import { Text, Button } from "@/ui-stub";
import { useDebounce } from "../hooks/useDebounce";
import { SearchInput } from "./SearchInput";
import { ProjectList } from "./ProjectList";
import { Filters } from "./Filters";
import { ProjectDetail } from "./ProjectDetail";

const projectsSource = projectsData as Project[];

/**
 * Convert the current search and filter state into URL parameters.
 * Multiple tag selections become repeated `tag` entries, which are easy to read
 * and restore with `URLSearchParams.getAll()`.
 */
function buildParams(query: string, statusFilter: string, tagFilter: string[]) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (statusFilter) params.set("status", statusFilter);
  tagFilter.forEach((tag) => params.append("tag", tag));
  return params;
}

/**
 * Page-level component for the Project Hub.
 *
 * This component reads filters from the URL, applies them to the project list,
 * and opens a project detail overlay when a project route is active.
 * Search, status, and tag state are kept in URLSearchParams so the view is
 * bookmarkable and browser navigation works naturally.
 */
export function ProjectHub() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const params = useParams<{ projectId?: string }>();

  const selectedId = params.projectId ?? null;
  const queryParam = searchParams.get("q") ?? "";
  const statusParam = searchParams.get("status") ?? "";
  const tags = searchParams.getAll("tag");

  const [query, setQuery] = useState(queryParam);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadProjects = () => {
    setIsLoading(true);
    setLoadError(null);

    const timer = window.setTimeout(() => {
      try {
        setProjects(projectsSource);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        setLoadError(
          error instanceof Error ? error.message : "Failed to load projects.",
        );
      }
    }, 800);

    return () => window.clearTimeout(timer);
  };

  useEffect(() => {
    const cleanup = loadProjects();
    return cleanup;
  }, []);

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const debouncedQuery = useDebounce(query, 300);

  const availableTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

  const filteredProjects = projects.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(debouncedQuery.toLowerCase());
    const matchesStatus = statusParam === "" || p.status === statusParam;
    const matchesTags =
      tags.length === 0 || tags.some((tag) => p.tags.includes(tag));
    return matchesQuery && matchesStatus && matchesTags;
  });

  const updateSearch = (updated: {
    q?: string;
    status?: string;
    tagFilter?: string[];
  }) => {
    const nextQuery = updated.q !== undefined ? updated.q : queryParam;
    const nextStatus =
      updated.status !== undefined ? updated.status : statusParam;
    const nextTags = updated.tagFilter !== undefined ? updated.tagFilter : tags;
    const nextParams = buildParams(nextQuery, nextStatus, nextTags);
    setSearchParams(nextParams, { replace: true });
  };

  const handleSelect = (id: string) => {
    const nextParams = searchParams.toString();
    navigate(`/projects/${id}${nextParams ? `?${nextParams}` : ""}`);
  };

  const handleCloseDetail = () => {
    const nextParams = searchParams.toString();
    navigate(`/${nextParams ? `?${nextParams}` : ""}`);
  };

  const handleRetry = () => {
    loadProjects();
  };

  const selectedProject =
    projects.find((project) => project.id === selectedId) ?? null;

  return (
    <div className={`app-shell${selectedProject ? " overlay-active" : ""}`}>
      <main
        aria-labelledby="app-title"
        className={selectedProject ? "content-blurred" : ""}
      >
        <Text as="h1" id="app-title" tone="title">
          Project Hub Lite
        </Text>
        <SearchInput
          value={query}
          onChange={(value) => updateSearch({ q: value })}
          placeholder="Search by title or description..."
        />
        <Filters
          statusFilter={statusParam}
          onStatusChange={(value) => updateSearch({ status: value })}
          tagFilter={tags}
          onTagChange={(value) => updateSearch({ tagFilter: value })}
          availableTags={availableTags}
        />

        {isLoading ? (
          <div className="loading-state" role="status">
            <Text tone="body">Loading projects…</Text>
          </div>
        ) : loadError ? (
          <div className="error-state" role="alert">
            <Text tone="body">{loadError}</Text>
            <Button onClick={handleRetry}>Try again</Button>
          </div>
        ) : (
          <ProjectList
            projects={filteredProjects}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        )}
      </main>

      {selectedProject ? (
        <>
          <div
            className="detail-backdrop"
            onClick={handleCloseDetail}
            aria-hidden="true"
          />
          <ProjectDetail
            project={selectedProject}
            onClose={handleCloseDetail}
          />
        </>
      ) : null}
    </div>
  );
}

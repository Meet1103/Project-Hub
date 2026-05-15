import { Text } from "@/ui-stub";

interface FiltersProps {
  statusFilter: string;
  onStatusChange: (status: string) => void;
  tagFilter: string[];
  onTagChange: (tags: string[]) => void;
  availableTags: string[];
}

/**
 * Filter controls for status and tags.
 * The parent component handles URL synchronization and state updates.
 */
export function Filters({
  statusFilter,
  onStatusChange,
  tagFilter,
  onTagChange,
  availableTags,
}: FiltersProps) {
  return (
    <div className="mt-4 space-y-4">
      <div>
        <Text tone="body" className="block text-sm font-medium">
          Filter by Status:
        </Text>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      <div>
        <Text tone="body" className="block text-sm font-medium">
          Filter by Tags:
        </Text>
        <div className="mt-2 flex flex-wrap gap-3">
          {availableTags.map((tag) => (
            <label
              key={tag}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-3 py-1 text-sm"
            >
              <input
                type="checkbox"
                checked={tagFilter.includes(tag)}
                onChange={(e) => {
                  if (e.target.checked) {
                    onTagChange([...tagFilter, tag]);
                  } else {
                    onTagChange(tagFilter.filter((t) => t !== tag));
                  }
                }}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span>{tag}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

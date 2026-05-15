import { Text } from "@/ui-stub";

/**
 * Fallback component shown for any unrecognized route.
 * Keeps the app shell styling and provides a simple message for invalid paths.
 */
export function NotFound() {
  return (
    <div className="app-shell">
      <main aria-labelledby="notfound-title">
        <Text as="h1" id="notfound-title" tone="title">
          Page not found
        </Text>
        <Text tone="body" style={{ marginTop: "1rem" }}>
          The page you are looking for does not exist. Return to the project
          list using the browser back button or the home URL.
        </Text>
      </main>
    </div>
  );
}

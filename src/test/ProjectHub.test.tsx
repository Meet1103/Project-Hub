import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it } from "vitest";
import App from "../App";

describe("Project Hub", () => {
  it("shows a loading state and then renders projects", async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole("status")).toHaveTextContent(/loading projects/i);

    expect(
      await screen.findByText(/advertising campaign console/i),
    ).toBeInTheDocument();
  });

  it("filters projects based on the search input", async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    const searchInput = await screen.findByRole("textbox", {
      name: /search projects/i,
    });

    fireEvent.change(searchInput, { target: { value: "legacy" } });

    expect(await screen.findByText(/legacy csv import/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/advertising campaign console/i),
    ).not.toBeInTheDocument();
  });
});

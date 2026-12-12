import { test, expect } from "vitest";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

// Skipped as the book instructs: App now returns DisplayTodos,
// so the "Learn React" link no longer exists.
test.skip("renders learn react link", () => {
  const { getByText } = render(<App />);
  const linkElement = getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

// The book imports "@testing-library/jest-dom". The "/vitest" entry
// registers the same matchers and also adds their TypeScript types to
// Vitest's expect (otherwise toBeInTheDocument is a type error).
import "@testing-library/jest-dom/vitest";

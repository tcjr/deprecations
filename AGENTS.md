# AGENTS.md

This document provides guidelines and commands for agentic coding agents operating within this repository. Adhering to these conventions ensures consistency, maintainability, and compatibility with the existing codebase.

## 1. Build, Lint, and Test Commands

### Build Commands

- **Production Build:** `pnpm build`
  - Used to create an optimized production-ready build of the application.
- **Development Build:** `pnpm vite build --mode development`
  - Used for development purposes, often with less aggressive optimizations for faster rebuilds.

### Linting Commands

Linting helps maintain code quality and consistency. Agents should run linting checks regularly and fix any reported issues.

- **Run All Linters:** `pnpm lint`
  - Executes all configured linters for the project.
- **Fix All Linting Issues:** `pnpm lint:fix`
  - Attempts to automatically fix fixable linting errors across all configured linters and applies Prettier formatting.
- **Specific Linting Tools:**
  - **CSS Linting:** `pnpm lint:css`
    - To fix CSS issues: `pnpm lint:css:fix`
  - **Handlebars Template Linting:** `pnpm lint:hbs`
    - To fix Handlebars issues: `pnpm lint:hbs:fix`
  - **JavaScript/TypeScript Linting:** `pnpm lint:js`
    - To fix JavaScript/TypeScript issues: `pnpm lint:js:fix`
  - **Markdown Linting:** `pnpm lint:md`
  - **TypeScript Type Checking:** `pnpm lint:types`
    - Performs static type analysis without emitting JavaScript.

### Testing Commands

- **Run All Tests:** `pnpm test`
  - This command builds the application in development mode and then runs all QUnit tests found in the `dist` directory.
- **Running a Single Test:**
  - The underlying test runner is `ember test`. To run a specific test, you can often use the `--filter` flag, for example:
    `ember test --filter "MyComponent renders correctly"`
  - Agents should consult the `ember test --help` output or Ember's testing documentation for more advanced filtering options if `pnpm test` does not directly support it.

### Formatting Commands

- **Format Code:** `pnpm format`
  - Applies Prettier formatting to all supported files in the project.
- **Check Formatting:** `pnpm lint:format`
  - Checks if all files are formatted according to Prettier rules without making changes.

## 2. Code Style Guidelines

### Imports

- **Path Aliases:** Use the defined path aliases for modules within the application:
  - `#app/*` for `app/*`
  - `#components/*` for `app/components/*`
  - `#services/*` for `app/services/*`
  - `#tests/*` for `tests/*`
- **Ordering:** Maintain a consistent import order. Automated tools like ESLint and Prettier, along with any configured import sorters, should enforce this. Generally, external dependencies first, then internal project modules, grouped by alias or relative path.

### Formatting

- **Automated with Prettier:** All code formatting is handled automatically by Prettier. Agents must run `pnpm format` before committing any changes.
- **Configuration:** The `.prettierrc` (if present) or default Prettier settings dictate the formatting rules.

### Types

- **TypeScript Preference:** New code should be written in TypeScript (`.ts`, `.mts`, `.gts`) to leverage static type checking.
- **Ember TypeScript Conventions:** Adhere to Ember's official TypeScript conventions and best practices, especially concerning component and service typing.
- **Strict Typing:** Strive for strong, explicit typing. Avoid using `any` unless absolutely necessary, and only with a clear justification.
- **JavaScript Compatibility:** While TypeScript is preferred, existing JavaScript files (`.js`, `.mjs`) are allowed (`allowJs: true` in `tsconfig.json`). Ensure consistency if modifying existing JavaScript.

### Naming Conventions

- **Variables and Functions:** Use `camelCase` (e.g., `myVariable`, `calculateTotal`).
- **Classes and Components:** Use `PascalCase` (e.g., `MyComponent`, `UserService`).
- **Files and Directories (Ember Convention):**
  - Most application files (components, routes, services) should use `kebab-case` (e.g., `my-component.gts`, `user-service.ts`).
  - Utility files or helper modules might use `camelCase` or `kebab-case` depending on context and established patterns.
- **Constants:** Use `UPPER_SNAKE_CASE` for global, immutable constants (e.g., `MAX_RETRIES`).

### Error Handling

- **Synchronous Code:** Use standard `try...catch` blocks to handle synchronous errors gracefully.
- **Asynchronous Code:** Utilize `Promise.prototype.catch()` or `try...catch` with `async/await` for handling errors in asynchronous operations.
- **Meaningful Errors:** Provide clear, concise, and actionable error messages.
- **Logging:** Log errors appropriately, using the project's established logging mechanisms (if any) to aid debugging and monitoring.

### Comments

- **Purpose:** Add comments to explain _why_ a particular piece of code exists or _how_ complex logic works, rather than simply restating _what_ the code does.
- **Conciseness:** Keep comments brief, relevant, and easy to understand.
- **Maintenance:** Ensure comments are kept up-to-date with code changes. Outdated comments are worse than no comments.

### General Guidelines

- **Consistency:** Always prioritize consistency with existing code patterns and conventions in the codebase. When in doubt, examine surrounding files for guidance.
- **Modularity:** Prefer creating small, focused functions, components, and modules that adhere to the Single Responsibility Principle.
- **Readability:** Write clear, self-documenting code. The goal is for code to be easily understood by other developers (and agents).
- **No Magic Values:** Avoid "magic numbers" or "magic strings." Define constants or enums for such values to improve readability and maintainability.
- **Dead Code:** Remove unused code, variables, or imports. Linting should help identify some of these.

---

**No Cursor or Copilot-specific rules were found in the repository.**

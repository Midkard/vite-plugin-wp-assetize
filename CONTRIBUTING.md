# Contributing to vite-plugin-wp-assetize

Thank you for your interest in contributing to this project!

## Development Setup

### Prerequisites

- Node.js 18+
- pnpm (package manager)

### Installation

1. Clone the repository:
```bash
git clone https://gitlab.dn-ms.ru/dnt-theme/vite-plugin-wp-assetize.git
cd vite-plugin-wp-assetize
```

2. Install dependencies:
```bash
pnpm install
```

3. Build the project:
```bash
npm run build
```

## Project Structure

```
src/
├── index.ts        # Main entry point, exports plugin and externals
├── plugin.ts       # Core Vite plugin implementation
├── wp-globals.ts   # WordPress package externalization mappings
├── woo-globals.ts  # WooCommerce package externalization mappings
└── utils.ts        # Utility functions
```

## Development Workflow

### Build

Compile TypeScript to JavaScript:

```bash
npm run build
```

### Linting

Run ESLint with auto-fix:

```bash
npm run lint
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

## Code Style Guidelines

### TypeScript

- Target: ES2020
- Module: ES Modules (NodeNext)
- Strict mode enabled
- Use explicit `type` imports where applicable

### Formatting (Prettier)

- No semicolons
- Single quotes
- Arrow function parentheses always required
- Print width: 100 characters
- 2-space indentation

### Linting

- Unused variables/parameters must start with `_`
- Follow ESLint recommended rules

## Commit Messages

This project uses [semantic-release](https://semantic-release.gitbook.io/) for automated versioning. Please follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New features (minor version bump)
- `fix:` - Bug fixes (patch version bump)
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Build process or auxiliary tool changes

### Examples

```
feat: add support for @woocommerce/settings package
fix: handle missing block.json gracefully
docs: update README with block development example
```

**Note:** To skip CI/CD pipeline, add `[skip ci]` to your commit message.

## Testing

Currently, this project relies on:

1. **Type checking** - Run `npm run build` to ensure TypeScript compiles
2. **Linting** - Run `npm run lint` to verify code style
3. **Manual integration testing** - Test in a real Vite/WordPress project

When testing:
- Verify generated `.asset.php` files contain correct dependencies
- Check that version hashes are generated correctly
- Test block development workflow if applicable

## Submitting Changes

1. Create a new branch for your changes
2. Make your changes following the code style guidelines
3. Run build and lint to ensure everything passes
4. Commit with conventional commit messages
5. Push your branch and create a merge request

## Reporting Issues

When reporting issues, please include:

- Node.js version
- Vite version
- Plugin version
- Minimal reproduction steps
- Expected vs actual behavior

## Questions?

Feel free to open an issue on [GitLab](https://gitlab.dn-ms.ru/dnt-theme/vite-plugin-wp-assetize/-/issues) for any questions or discussions.

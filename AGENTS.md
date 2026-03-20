# vite-plugin-wp-assetize

Vite plugin to create WordPress PHP asset files. This plugin analyzes JavaScript/TypeScript imports during the Vite build process and generates WordPress-compatible `.asset.php` files containing dependency information and version hashes.

## Project Overview

This is a Vite plugin specifically designed for WordPress and WooCommerce development. It:

- Scans source files for imports from `@wordpress/*` and `@woocommerce/*` packages
- Maps these imports to their corresponding WordPress global variables and script handles
- Generates `.asset.php` files that WordPress uses to register scripts with correct dependencies
- Supports WordPress block development with special handling for block assets

### Key Features

- Automatic detection of WordPress and WooCommerce package imports
- Generation of PHP asset files with dependency arrays and version hashes
- Support for WordPress block development (handles `block.json`, `render.php`)
- SHA-1 hash generation for cache-busting

## Technology Stack

- **Runtime**: Node.js (ES Modules)
- **Language**: TypeScript 5.9+
- **Module System**: ES Modules (`"type": "module"`)
- **Target**: ES2020 with NodeNext module resolution
- **Package Manager**: pnpm
- **Build Tool**: TypeScript Compiler (tsc)

### Dependencies

- `estree-walker` (^3.0.3) - AST traversal for analyzing import statements

### Dev Dependencies

- TypeScript 5.9+ with strict mode enabled
- ESLint 9 with TypeScript support
- Prettier with import organization plugin
- semantic-release for automated publishing
- Vite 8 (peer dependency for plugin development)

## Project Structure

```
src/
├── index.ts        # Main entry point, exports plugin and externals list
├── plugin.ts       # Core Vite plugin implementation
├── wp-globals.ts   # WordPress package externalization mappings
├── woo-globals.ts  # WooCommerce package externalization mappings
└── utils.ts        # Utility functions (camelCaseDash)

lib/                # Compiled JavaScript output (gitignored)
├── *.js            # Compiled JavaScript files
└── *.d.ts          # TypeScript declaration files
```

### Module Organization

- **`index.ts`**: Exports the main `assetize` plugin function and a curated list of common WordPress externals (`wpExternals`)
- **`plugin.ts`**: Contains the Vite plugin implementation with `resolveId`, `transform`, and `generateBundle` hooks
- **`wp-globals.ts`**: Defines mappings for WordPress packages to their global variables and script handles
- **`woo-globals.ts`**: Defines mappings for WooCommerce packages to their global variables and script handles
- **`utils.ts`**: Shared utility functions for string transformations

## Build and Development Commands

```bash
# Install dependencies
pnpm install

# Build the project (compile TypeScript)
npm run build
# or: tsc

# Lint and fix code
npm run lint
# or: eslint src/ --fix

# Format code with Prettier
npm run format
# or: prettier --write src/

# Publish release (CI only)
npm run semantic-release
```

### Build Process

1. TypeScript compiler (`tsc`) reads from `src/` and outputs to `lib/`
2. Declaration files (`.d.ts`) are generated alongside compiled JavaScript
3. The `lib/` directory is published to npm (source files are excluded via `.npmignore`)

## Code Style Guidelines

### TypeScript Configuration

- Target: ES2020
- Module: NodeNext (ES Modules)
- Strict mode enabled with additional checks:
  - `noUnusedLocals: true`
  - `noUnusedParameters: true`
  - `noFallthroughCasesInSwitch: true`
- `verbatimModuleSyntax: true` for explicit import/export types

### Formatting (Prettier)

- No semicolons
- Single quotes for strings and JSX
- Arrow function parentheses always required
- Print width: 100 characters
- Tab width: 2 spaces (spaces, not tabs)
- Automatic import organization via `prettier-plugin-organize-imports`

### Linting (ESLint)

- Base: ESLint recommended + TypeScript ESLint recommended
- Unused variables/parameters must start with `_`
- Browser globals for source files, Node.js globals for config files
- Prettier integration for formatting consistency

### Editor Configuration

The project uses EditorConfig with:
- LF line endings
- UTF-8 encoding
- 2-space indentation
- Trailing whitespace trimming
- Final newline insertion
- Max line length: 100 characters

## Testing Strategy

Currently, this project does not have an automated test suite. Testing is done through:

1. **Manual integration testing** - Using the plugin in real Vite/WordPress projects
2. **Type checking** - TypeScript strict mode catches type errors at build time
3. **Linting** - ESLint ensures code quality and consistency

When making changes:
- Run `npm run build` to ensure TypeScript compiles without errors
- Run `npm run lint` to verify code style
- Test the plugin in a WordPress project to verify generated asset files

## Publishing and Deployment

### CI/CD Pipeline (GitLab)

The project uses GitLab CI/CD with semantic-release:

1. **Trigger**: Push to default branch
2. **Environment**: `guergeiro/pnpm:24-9` Docker image
3. **Steps**:
   - Install dependencies: `pnpm i`
   - Configure npm registry authentication for GitLab Package Registry
   - Build: `npm run build`
   - Release: `npm run semantic-release`

### Semantic Release

Automated versioning and publishing based on conventional commits:

- Analyzes commit messages to determine version bump (major/minor/patch)
- Generates release notes
- Publishes to:
  - GitLab Package Registry (`@dnt-theme/vite-plugin-wp-assetize`)
  - npm registry

### Skip CI

Add `[skip ci]` to commit message to skip the CI pipeline.

## Security Considerations

- The plugin reads and emits files from the build directory - ensure build directories are not world-writable
- No user input is executed or evaluated
- File paths are constructed using Node.js `path` module to prevent path traversal
- SHA-1 is used for content hashing (cache-busting only, not cryptographic security)

## Usage Example

```typescript
// vite.config.ts
import wpAssetize from '@dnt-theme/vite-plugin-wp-assetize'

export default {
  plugins: [
    wpAssetize.assetize('src')
  ]
}
```

The plugin will:
1. Scan all JS/TS/JSX/TSX files in `src/` for imports
2. Identify WordPress/WooCommerce package imports
3. Generate `.asset.php` files in the output directory with dependency arrays

### Block Development

When the plugin detects entry points in `src/blocks/{block-name}/`, it:
- Generates `blocks/{block-name}/asset.php`
- Copies `block.json` and `render.php` to the output directory

## Key Implementation Details

### Import Analysis

The plugin uses `estree-walker` to traverse the AST of source files and identify `ImportDeclaration` nodes. It then maps these to WordPress global variables using the `requestToExternal` function.

### Dependency Resolution

Dependencies are tracked per-file in a `globalImports` object and recursively resolved during the `generateBundle` phase to build the complete dependency tree for each entry point.

### WordPress Package Mappings

WordPress packages (`@wordpress/*`) are mapped to:
- Global variable: `wp.{camelCasedPackageName}` (e.g., `@wordpress/api-fetch` → `wp.apiFetch`)
- Script handle: `wp-{package-name}` (e.g., `@wordpress/api-fetch` → `wp-api-fetch`)

Special cases exist for React, Lodash, jQuery, and other common dependencies.

### WooCommerce Package Mappings

WooCommerce packages (`@woocommerce/*`) are mapped to:
- Global variable: `wc.{camelCasedPackageName}` (with some irregular mappings)
- Script handle: `wc-{package-name}` (with some irregular mappings)

See `woo-globals.ts` for the complete list of supported packages and irregular mappings.

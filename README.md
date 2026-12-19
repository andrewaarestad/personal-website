# Personal Website

> A modern personal website built with Next.js 15 - A playground and showcase for AI-assisted development

[![PR Checks](https://github.com/andrewaarestad/personal-website/actions/workflows/pr-checks.yml/badge.svg)](https://github.com/andrewaarestad/personal-website/actions/workflows/pr-checks.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

This repository houses a personal website with a focus on modern web technologies and AI-assisted development workflows. It serves as both a functional website and a public example of how AI agents can effectively contribute to software development.

**[How this site was built →](https://andrewaarestad.github.io/personal-website/)** A short page (served by GitHub Pages from [`pages-site/`](./pages-site/)) on what this site is and how it was built with AI coding agents.

### Tech Stack

- **Framework**: Next.js 15 (App Router, React 19)
- **Language**: TypeScript 5.7 (strict mode)
- **Styling**: Tailwind CSS 3 with shadcn/ui
- **Monorepo**: Turborepo with pnpm workspaces
- **Testing**: Vitest + Testing Library
- **CI/CD**: GitHub Actions

## Project Structure

```
personal-website/
├── apps/
│   └── website/              # Next.js application
│       ├── src/
│       │   ├── app/         # App Router pages
│       │   ├── components/  # React components
│       │   └── lib/         # Utilities
│       └── public/          # Static assets
│
├── .github/
│   └── workflows/           # CI/CD workflows
│
└── docs/                    # Documentation
```

## Getting Started

### Prerequisites

- **Node.js**: 22 or higher
- **pnpm**: 9 or higher

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/andrewaarestad/personal-website.git
   cd personal-website
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. (Optional) Set up environment variables:

   ```bash
   cp apps/website/.env.example apps/website/.env.local
   ```

4. Start development server:
   ```bash
   pnpm dev
   ```

Visit [http://localhost:3000](http://localhost:3000) to see the website.

## Available Scripts

### Root Commands

- `pnpm dev` - Start all packages in development mode
- `pnpm build` - Build all packages
- `pnpm test` - Run tests across all packages
- `pnpm lint` - Lint all packages
- `pnpm type-check` - Type check all packages
- `pnpm format` - Format all files with Prettier
- `pnpm format:check` - Check formatting
- `pnpm pr-check` - Run every CI check (format, lint, type-check, build, test) in parallel
- `pnpm clean` - Clean all build artifacts and dependencies

### Package-Specific Commands

```bash
# Run commands in specific packages
pnpm --filter @personal-website/website dev
pnpm --filter @personal-website/website test:watch
```

## Monorepo Architecture

This project uses Turborepo for high-performance monorepo management:

- **Intelligent Caching**: Turborepo caches task outputs for faster rebuilds
- **Parallel Execution**: Tasks run in parallel when possible
- **Dependency Graph**: Automatic task ordering based on package dependencies

### Packages

#### `@personal-website/website`

The main Next.js application with:

- Server Components for optimal performance
- shadcn/ui integration for beautiful UI components
- Configured for content management (future)
- Admin interface (future)

## AI-Assisted Development

This repository is designed as a showcase for AI agent collaboration. See [docs/ai-agents.md](./docs/ai-agents.md) for details on:

- Using shadcn MCP for UI component generation
- Best practices for AI-assisted development
- Example prompts and workflows

## Testing

### Unit & Integration Tests

```bash
# Run all tests
pnpm test

# Watch mode
pnpm --filter @personal-website/website test:watch
```

### E2E Tests (Future)

Playwright tests will be added for end-to-end testing with MCP integration.

## Deployment

The site deploys to Vercel on every push to `main`, with preview deployments for pull requests.
See [docs/deployment.md](./docs/deployment.md).

## Contributing

This is a personal project, but contributions and suggestions are welcome! Feel free to:

1. Open issues for bugs or feature requests
2. Submit PRs for improvements
3. Use this as a template for your own projects

## CI/CD

GitHub Actions automatically runs on pull requests:

- ✅ Format checking
- ✅ Linting
- ✅ Type checking
- ✅ Building
- ✅ Testing

See [.github/workflows/pr-checks.yml](./.github/workflows/pr-checks.yml) for details.

## Development Roadmap

- [x] Initial monorepo setup
- [x] Next.js app with shadcn/ui configuration
- [x] GitHub Actions CI/CD
- [x] Production deployment on Vercel
- [ ] Content management system
- [ ] Admin interface with authentication
- [ ] Blog functionality
- [ ] Image management
- [ ] Playwright E2E tests

## License

MIT © [Andrew Aarestad](https://github.com/andrewaarestad)

# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Parallel Image Processing System (`artifacts/image-processor`)
- React + Vite frontend, preview path: `/`
- Dark "scientific instrument" UI with operation selector, image upload, side-by-side comparison
- Displays sequential vs parallel execution timing and speedup ratio with recharts bar chart

### API Server (`artifacts/api-server`)
- Express 5 backend, preview path: `/api`
- Image processing routes: `POST /api/process`, `GET /api/operations`
- Real parallel processing using Node.js Worker Threads + SharedArrayBuffer
- `sharp` library for image decoding/encoding (JPEG, PNG, WebP)
- Supported operations: grayscale, Gaussian blur, Sobel edge detection, thresholding, resize

## Image Processing Architecture

- **Sequential**: Each operation processes pixels in a loop on the main thread
- **Parallel**: Image buffer split into N horizontal strips (N = CPU cores, max 4), each processed by a separate Worker Thread using SharedArrayBuffer for zero-copy memory sharing
- Operations: grayscale (luminance formula), blur (box kernel), edge detection (Sobel operator), threshold (binary segmentation), resize (libvips via sharp)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
